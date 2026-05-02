document.addEventListener('DOMContentLoaded', () => {
    
    const fieldMapping = {
        'input-nama': 'display-nama',
        'input-jabatan': 'display-jabatan',
        'input-email': 'display-email',
        'input-phone': 'display-phone',
        'input-pengalaman': 'display-pengalaman'
    };

    for (const [inputId, displayId] of Object.entries(fieldMapping)) {
        const inputElement = document.getElementById(inputId);
        const displayElement = document.getElementById(displayId);

        if (inputElement && displayElement) {
            inputElement.addEventListener('input', () => {

                if (inputElement.value.trim() === "") {
                    displayElement.innerText = "Belum diisi";
                }   else {
                        displayElement.innerText = inputElement.value;
                    }
            });
        }
    }

    const btnPrint = document.querySelector('.btn-print');
    btnPrint.addEventListener('click', () => {
        console.log("Mempersiapkan dokumen sebelum dicetak...")
    })
})