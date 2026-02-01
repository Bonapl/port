var form = document.getElementById("setform");
  form.addEventListener("submit",e =>{
    e.preventDefault();
    fetch(form.action, {
      method: "POST",
        body: new FormData(document.getElementById("setform")),
    })
    .then(respon => respon.json()
    ).then((html) => {
      window.open("message.html","_self");
      form.reset();

    });
  });