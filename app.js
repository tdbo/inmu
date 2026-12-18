document.getElementById('messageFile').addEventListener('change', function(e) {
      const fileName = this.files[0] ? this.files[0].name : 'ファイルが選択されていません';
      const label = document.getElementById('fileInputLabel');
      const nameDisplay = document.getElementById('fileName');

      nameDisplay.textContent = fileName;

      if (this.files[0]) {
        label.classList.add('has-file');
        nameDisplay.style.color = '#0b6b52';
      } else {
        label.classList.remove('has-file');
        nameDisplay.style.color = '#b3253e';
      }
    });

    const languageOptions = document.querySelectorAll('.language-option');
    languageOptions.forEach(option => {
      option.addEventListener('click', function(e) {
        if (e.target.type !== 'checkbox') {
          const checkbox = this.querySelector('input[type="checkbox"]');
          checkbox.checked = !checkbox.checked;
          this.classList.toggle('selected', checkbox.checked);
        } else {
          this.classList.toggle('selected', e.target.checked);
        }
      });
    });

    const messageOptionBtns = document.querySelectorAll('.message-option-btn');
    const fileInputContainer = document.getElementById('fileInputContainer');
    const textInputContainer = document.getElementById('textInputContainer');

    messageOptionBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const option = this.getAttribute('data-option');

        messageOptionBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        fileInputContainer.classList.remove('active');
        textInputContainer.classList.remove('active');

        if (option === 'file') {
          fileInputContainer.classList.add('active');
        } else {
          textInputContainer.classList.add('active');
        }

        checkFormValidity();
      });
    });
