document.addEventListener('DOMContentLoaded', () => {

    function handleSelection(groupSelector, itemSelector) {
        const groups = document.querySelectorAll(groupSelector);

        groups.forEach(group => {
            const items = group.querySelectorAll(itemSelector);

            items.forEach(item => {
                item.addEventListener('click', () => {
                    items.forEach(i => i.classList.remove('selected'));

                    item.classList.add('selected');

                    if (item.classList.contains('colorOption')) {
                        updateColorLabel(item);
                    }
                });
            });
        });
    }

    function updateColorLabel(item) {
        const label = document.querySelector('.colorSelected');
        if (!label) return;

        const colorClass = Array.from(item.classList).find(c => c !== 'colorOption' && c !== 'selected');

        if (colorClass) {
            label.textContent = `Color - ${colorClass.charAt(0).toUpperCase() + colorClass.slice(1)}`;
        }
    }

    handleSelection('.modelBuyDetails', '.modelOption');

    handleSelection('.colorOptions', '.colorOption');

    handleSelection('.storageOptions', 'li');
});
