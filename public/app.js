class EnglishStudyTool {
    constructor() {
        this.currentMode = 'normal';
        this.currentWord = null;
        this.easyWrongCount = 0;
        this.hardCount = 0;
        this.totalWords = 0;
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadStats();
        this.loadNextWord();
    }

    bindEvents() {
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.switchMode(btn.dataset.mode);
            });
        });

        document.getElementById('nextWordBtn').addEventListener('click', () => {
            this.loadNextWord();
        });

        document.getElementById('markEasyWrongBtn').addEventListener('click', () => {
            this.markAsEasyWrong();
        });

        document.getElementById('markHardBtn').addEventListener('click', () => {
            this.markAsHard();
        });

        document.getElementById('removeFromListBtn').addEventListener('click', () => {
            this.removeFromList();
        });
    }

    switchMode(mode) {
        this.currentMode = mode;
        
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.mode === mode) {
                btn.classList.add('active');
            }
        });

        const removeButton = document.getElementById('removeButton');
        const markButtons = document.getElementById('markButtons');

        if (mode === 'normal') {
            removeButton.style.display = 'none';
            markButtons.style.display = 'block';
        } else {
            removeButton.style.display = 'block';
            markButtons.style.display = 'none';
        }

        this.loadNextWord();
    }

    async loadStats() {
        try {
            const [wordsRes, easyWrongRes, hardRes] = await Promise.all([
                fetch('/api/words'),
                fetch('/api/easy-wrong'),
                fetch('/api/hard-to-remember')
            ]);

            if (wordsRes.ok) {
                const words = await wordsRes.json();
                this.totalWords = words.length;
                document.getElementById('totalWords').textContent = this.totalWords;
            }

            if (easyWrongRes.ok) {
                const easyWrong = await easyWrongRes.json();
                this.easyWrongCount = easyWrong.length;
                document.getElementById('easyWrongCount').textContent = this.easyWrongCount;
                document.getElementById('easyWrongStats').textContent = this.easyWrongCount;
            }

            if (hardRes.ok) {
                const hard = await hardRes.json();
                this.hardCount = hard.length;
                document.getElementById('hardCount').textContent = this.hardCount;
                document.getElementById('hardStats').textContent = this.hardCount;
            }
        } catch (error) {
            console.error('加载统计数据失败:', error);
        }
    }

    async loadNextWord() {
        const wordCard = document.getElementById('wordCard');
        const emptyState = document.getElementById('emptyState');

        try {
            let endpoint = '/api/words/random';
            
            if (this.currentMode === 'easy-wrong') {
                endpoint = '/api/easy-wrong/random';
            } else if (this.currentMode === 'hard') {
                endpoint = '/api/hard-to-remember/random';
            }

            const response = await fetch(endpoint);

            if (!response.ok) {
                if (response.status === 404) {
                    wordCard.style.display = 'none';
                    emptyState.style.display = 'block';
                    return;
                }
                throw new Error('获取单词失败');
            }

            this.currentWord = await response.json();

            wordCard.style.display = 'block';
            emptyState.style.display = 'none';

            document.getElementById('currentWord').textContent = this.currentWord.word;
            document.getElementById('pronunciation').textContent = this.currentWord.pronunciation || '';

            this.renderMeanings();

        } catch (error) {
            console.error('加载单词失败:', error);
            this.showToast('加载单词失败，请稍后重试', 'error');
        }
    }

    renderMeanings() {
        const meaningsList = document.getElementById('meaningsList');
        
        if (!this.currentWord || !this.currentWord.meanings) {
            meaningsList.innerHTML = '<p class="no-meaning">暂无释义</p>';
            return;
        }

        if (this.currentWord.meaning && !this.currentWord.meanings) {
            meaningsList.innerHTML = `
                <div class="meaning-item">
                    <span class="pos-tag pos-unknown">词义</span>
                    <div class="definition-list">
                        <p class="definition">${this.currentWord.meaning}</p>
                    </div>
                </div>
            `;
            return;
        }

        const posLabels = {
            'v.': '动词',
            'n.': '名词',
            'adj.': '形容词',
            'adv.': '副词',
            'prep.': '介词',
            'conj.': '连词',
            'pron.': '代词',
            'num.': '数词',
            'art.': '冠词',
            'int.': '感叹词',
            'aux.': '助动词',
            'modal v.': '情态动词'
        };

        let html = '';
        this.currentWord.meanings.forEach((meaning, index) => {
            const posLabel = posLabels[meaning.pos] || meaning.pos;
            const posClass = this.getPosClass(meaning.pos);
            
            html += `
                <div class="meaning-item ${index > 0 ? 'with-border' : ''}">
                    <span class="pos-tag ${posClass}">${meaning.pos} ${posLabel}</span>
                    <div class="definition-list">
                        ${meaning.definitions.map((def, i) => `
                            <p class="definition">
                                <span class="definition-number">${i + 1}.</span>
                                ${def}
                            </p>
                        `).join('')}
                    </div>
                </div>
            `;
        });

        meaningsList.innerHTML = html;
    }

    getPosClass(pos) {
        const posMap = {
            'v.': 'pos-verb',
            'n.': 'pos-noun',
            'adj.': 'pos-adj',
            'adv.': 'pos-adv',
            'prep.': 'pos-prep',
            'conj.': 'pos-conj',
            'pron.': 'pos-pron',
            'num.': 'pos-num',
            'art.': 'pos-art',
            'int.': 'pos-int',
            'aux.': 'pos-aux',
            'modal v.': 'pos-modal'
        };
        return posMap[pos] || 'pos-unknown';
    }

    async markAsEasyWrong() {
        if (!this.currentWord) return;

        try {
            const response = await fetch('/api/easy-wrong', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ word: this.currentWord })
            });

            const data = await response.json();

            if (response.ok) {
                this.showToast(data.message, 'success');
                this.loadStats();
            } else {
                this.showToast(data.error || '添加失败', 'error');
            }
        } catch (error) {
            console.error('添加到易错词库失败:', error);
            this.showToast('添加失败，请稍后重试', 'error');
        }
    }

    async markAsHard() {
        if (!this.currentWord) return;

        try {
            const response = await fetch('/api/hard-to-remember', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ word: this.currentWord })
            });

            const data = await response.json();

            if (response.ok) {
                this.showToast(data.message, 'success');
                this.loadStats();
            } else {
                this.showToast(data.error || '添加失败', 'error');
            }
        } catch (error) {
            console.error('添加到难记忆词库失败:', error);
            this.showToast('添加失败，请稍后重试', 'error');
        }
    }

    async removeFromList() {
        if (!this.currentWord) return;

        let endpoint = '';
        if (this.currentMode === 'easy-wrong') {
            endpoint = `/api/easy-wrong/${this.currentWord.id}`;
        } else if (this.currentMode === 'hard') {
            endpoint = `/api/hard-to-remember/${this.currentWord.id}`;
        }

        if (!endpoint) return;

        try {
            const response = await fetch(endpoint, {
                method: 'DELETE'
            });

            const data = await response.json();

            if (response.ok) {
                this.showToast(data.message, 'success');
                this.loadStats();
                this.loadNextWord();
            } else {
                this.showToast(data.error || '移除失败', 'error');
            }
        } catch (error) {
            console.error('移除单词失败:', error);
            this.showToast('移除失败，请稍后重试', 'error');
        }
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast ${type} show`;

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new EnglishStudyTool();
});
