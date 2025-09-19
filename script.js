function loadChapter(num) {
    const body = document.body;
    body.innerHTML = "";
    const content = document.createElement("div");
    content.id = "chapter-content";
    body.appendChild(content);
    

    const script = document.createElement("script");
    script.src = `chapters/chapter${num}.js`;
    
    document.body.appendChild(script);
}
