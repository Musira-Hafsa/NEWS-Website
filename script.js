   function toggleText(btn) {
      let extra = btn.previousElementSibling.querySelector(".extra-text");
      if (extra.style.display === "none" || extra.style.display === "") {
        extra.style.display = "inline";
        btn.innerText = "Read Less";
      } else {
        extra.style.display = "none";
        btn.innerText = "Read More";
      }
    }