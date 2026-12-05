(() => {
    const stories = [...document.querySelectorAll(".story")];
    const links = [...document.querySelectorAll(".listado-historias a")];
    function selectStory(moveFocus) {
        const selected = stories.find(story => "#" + story.id === location.hash);
        if (!selected && moveFocus) return;
        const current = selected || stories[0];
        for (const story of stories) story.hidden = story !== current;
        for (const link of links) {
            if (link.hash === "#" + current.id) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
        }
        if (selected) {
            if (moveFocus) selected.focus({ preventScroll: true });
            selected.scrollIntoView({ block: "start" });
        }
    }
    selectStory(false);
    window.addEventListener("hashchange", () => selectStory(true));
})();
