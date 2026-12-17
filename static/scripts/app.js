

function showNotice (message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    document.body.append(toast);
    window.setTimeout(() => toast.remove(), 3200);
};

document.querySelectorAll('[data-notice]').forEach((element) => {
    element.addEventListener('click', (event) => {
        event.preventDefault();
        showNotice(element.dataset.notice);
    });
});

function loginAuth() {
    let loginForm = document.getElementById('login');
    loginForm?.addEventListener('submit',async (e) => {
        e.preventDefault();
        let formData = new FormData(loginForm);
        console.log();
        //window.location.href = `/login`;
       try {
            let status = await fetch(`https://${window.location.hostname}:3000/login`,{
            headers: {'Content-Type':'application/json'},
            method: 'POST',
            body: JSON.stringify({email:formData.get('email'),pwd:formData.get('password')})
        }); 
        console.log(status.statusText);
        showNotice(status.statusText);
        } catch (error) {
            console.error(error.message)
        }
        
    })
}

function validForm(form) {
    var formData = new FormData(form);
    const email = formData.get('email');
    const pwd = formData.get('password');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;// Basic email format validation
    const pwdRegex = /^[A-Za-z\d@$!%*?&]{8,}$/; // Minimum 
    console.log(email, pwd);

    if(emailRegex.test(email) && pwdRegex.test(pwd)){
        return true;
    } else if(emailRegex.test(email) == false){
        return 'Invalid Email, check format'
    }
}
/*document.querySelectorAll('[data-demo-auth]').forEach((form) => {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;

        // This is a front-end preview only; connect the existing auth flow here later.
        if (form.elements.namedItem('name')?.value) {
            sessionStorage.setItem('cloudlyDemoName', form.elements.namedItem('name').value.trim());
        }
        window.location.href = './dashboard.html';
    });
});*/

const dashboard = document.querySelector('.dashboard');

if (dashboard) {
    const filePicker = dashboard.querySelector('[data-file-picker]');
    const dropzone = dashboard.querySelector('[data-dropzone]');
    const fileList = dashboard.querySelector('[data-file-list]');
    const searchInput = dashboard.querySelector('[data-file-search]');
    const sortSelect = dashboard.querySelector('[data-file-sort]');
    const emptyState = dashboard.querySelector('[data-empty-files]');
    const totalFiles = dashboard.querySelector('[data-total-files]');
    const nameElement = dashboard.querySelector('[data-user-name]');
    const initialsElement = dashboard.querySelector('[data-user-initials]');
    const savedName = sessionStorage.getItem('cloudlyDemoName');

    if (savedName && nameElement && initialsElement) {
        nameElement.textContent = savedName;
        initialsElement.textContent = savedName.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
    }

    dashboard.querySelector('[data-trigger-upload]')?.addEventListener('click', () => filePicker?.click());

    const filterAndSortFiles = () => {
        if (!fileList || !searchInput || !sortSelect) return;
        const rows = [...fileList.querySelectorAll('[data-file-entry]')];
        const query = searchInput.value.trim().toLowerCase();
        rows.sort((a, b) => {
            if (sortSelect.value === 'name') return a.dataset.name.localeCompare(b.dataset.name);
            if (sortSelect.value === 'size') return a.dataset.size.localeCompare(b.dataset.size, undefined, { numeric: true });
            return Number(b.dataset.added || 0) - Number(a.dataset.added || 0);
        });
        rows.forEach((row) => {
            row.hidden = !row.dataset.name.toLowerCase().includes(query);
            fileList.insertBefore(row, emptyState);
        });
        if (emptyState) emptyState.hidden = rows.some((row) => !row.hidden);
    };

    searchInput?.addEventListener('input', filterAndSortFiles);
    sortSelect?.addEventListener('change', filterAndSortFiles);

    const addFilesLocally = (files) => {
        if (!fileList || !totalFiles) return;
        [...files].forEach((file, index) => {
            const row = document.createElement('div');
            const extension = file.name.split('.').pop()?.toUpperCase().slice(0, 4) || 'FILE';
            const type = file.type.startsWith('image/') ? 'image' : file.type.startsWith('video/') ? 'video' : '';
            row.className = 'file-row';
            row.dataset.fileEntry = '';
            row.dataset.name = file.name;
            row.dataset.size = `${file.size} B`;
            row.dataset.added = String(Date.now() + index);
            row.innerHTML = `<span class="file-name"><span class="file-type ${type}"></span><span><strong></strong><small>Ready in this preview</small></span></span><span class="file-meta"></span><span class="file-meta">Just now</span><button class="file-more" type="button" aria-label="Local preview file">···</button>`;
            row.querySelector('.file-type').textContent = extension;
            row.querySelector('.file-name strong').textContent = file.name;
            row.querySelector('.file-meta').textContent = formatFileSize(file.size);
            row.querySelector('.file-more').addEventListener('click', () => showNotice('This file is only selected in your browser preview; connect storage to upload it.'));
            fileList.insertBefore(row, emptyState);
        });
        totalFiles.textContent = String(Number(totalFiles.textContent) + files.length);
        filterAndSortFiles();
        showNotice(`${files.length} ${files.length === 1 ? 'file' : 'files'} added to this preview.`);
    };


    filePicker?.addEventListener('change', () => {
        if (filePicker.files?.length) addFilesLocally(filePicker.files);
        filePicker.value = '';
    });

    if (dropzone) {
        ['dragenter', 'dragover'].forEach((name) => {
            dropzone.addEventListener(name, (event) => {
                event.preventDefault();
                dropzone.classList.add('dragover');
            });
        });
        ['dragleave', 'drop'].forEach((name) => {
            dropzone.addEventListener(name, (event) => {
                event.preventDefault();
                dropzone.classList.remove('dragover');
            });
        });
        dropzone.addEventListener('drop', (event) => {
            if (event.dataTransfer?.files.length) addFilesLocally(event.dataTransfer.files);
        });
    }
}

function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    const units = ['KB', 'MB', 'GB', 'TB'];
    let size = bytes / 1024;
    let unit = 0;
    while (size >= 1024 && unit < units.length - 1) {
        size /= 1024;
        unit += 1;
    }
    return `${size.toFixed(size < 10 ? 1 : 0)} ${units[unit]}`;
}
loginAuth();