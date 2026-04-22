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

        document.getElementById('showMeaningBtn').addEventListener('click', () => {
            this.showMeaning();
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
            markButtons.style.display = 'none';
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
        const meaningArea = document.getElementById('meaningArea');
        const showMeaningBtn = document.getElementById('showMeaningBtn');
        const nextWordBtn = document.getElementById('nextWordBtn');
        const markButtons = document.getElementById('markButtons');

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

            meaningArea.innerHTML = '<p class="hint">点击下方按钮查看释义</p>';
            showMeaningBtn.style.display = 'inline-flex';
            nextWordBtn.style.display = 'none';
            markButtons.style.display = 'none';

        } catch (error) {
            console.error('加载单词失败:', error);
            this.showToast('加载单词失败，请稍后重试', 'error');
        }
    }

    showMeaning() {
        if (!this.currentWord) return;

        const meaningArea = document.getElementById('meaningArea');
        const showMeaningBtn = document.getElementById('showMeaningBtn');
        const nextWordBtn = document.getElementById('nextWordBtn');
        const markButtons = document.getElementById('markButtons');

        meaningArea.innerHTML = `<p class="meaning">${this.currentWord.meaning}</p>`;
        showMeaningBtn.style.display = 'none';
        nextWordBtn.style.display = 'inline-flex';

        if (this.currentMode === 'normal') {
            markButtons.style.display = 'block';
        }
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
