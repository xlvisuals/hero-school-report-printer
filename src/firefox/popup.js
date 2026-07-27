document.getElementById('printBtn').addEventListener('click', async () => {
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    
    browser.scripting.executeScript({
        target: { tabId: tab.id },
        func: printReport
    });
    
    window.close();
});

function printReport() {
    const reportEl = document.getElementById('ember939');
    if (!reportEl) {
        alert("Report #ember939 not found on this page!");
        return;
    }

    const originalDisplayStates = new Map();
    const originalBodyChildren = Array.from(document.body.children);

    originalBodyChildren.forEach(child => {
        if (!child.contains(reportEl)) {
            originalDisplayStates.set(child, child.style.display);
            child.style.display = 'none';
        }
    });

    const originalClasses = reportEl.className;
    reportEl.classList.remove('report-builder__preview', 'report-builder__preview--teal');

    let current = reportEl;
    const modifiedElements = [];
    while (current && current !== document.body) {
        modifiedElements.push({
            el: current,
            display: current.style.display,
            height: current.style.height,
            maxHeight: current.style.maxHeight,
            overflow: current.style.overflow
        });
        current.style.display = 'block';
        current.style.height = 'auto';
        current.style.maxHeight = 'none';
        current.style.overflow = 'visible';
        current = current.parentElement;
    }

    const printStyle = document.createElement('style');
    printStyle.id = 'temp-print-fix';
    printStyle.innerHTML = `
        @media print {
            body, html {
                height: auto !important;
                overflow: visible !important;
                background: white !important;
            }
            *, *:before, *:after {
                page-break-before: auto !important;
                page-break-after: auto !important;
                page-break-inside: auto !important;
                break-before: auto !important;
                break-after: auto !important;
                break-inside: auto !important;
            }
            svg {
                max-width: 100% !important;
                height: auto !important;
            }
        }
    `;
    document.head.appendChild(printStyle);

    window.print();

    setTimeout(() => {
        originalBodyChildren.forEach(child => {
            if (originalDisplayStates.has(child)) {
                child.style.display = originalDisplayStates.get(child);
            }
        });

        modifiedElements.forEach(item => {
            item.el.style.display = item.display;
            item.el.style.height = item.height;
            item.el.style.maxHeight = item.maxHeight;
            item.el.style.overflow = item.overflow;
        });

        reportEl.className = originalClasses;

        const injectedStyle = document.getElementById('temp-print-fix');
        if (injectedStyle) {
            injectedStyle.remove();
        }
    }, 1500);
}