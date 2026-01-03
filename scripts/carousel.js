document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');

    if (!track || !prevBtn || !nextBtn) return;

    const getScrollAmount = () => {
        const item = track.firstElementChild;
        if (!item) return track.clientWidth;
        const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
        return item.offsetWidth + gap;
    };

    prevBtn.addEventListener('click', () => {
        const amount = getScrollAmount();
        track.scrollBy({
            left: -amount,
            behavior: 'smooth'
        });
    });

    nextBtn.addEventListener('click', () => {
        const amount = getScrollAmount();
        track.scrollBy({
            left: amount,
            behavior: 'smooth'
        });
    });
});
