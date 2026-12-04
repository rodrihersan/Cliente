window.onload = function() {
    //creamos for y lo añadimos body
    let crearForm = document.createElement("form");
    body.append(crearForm);

    //creamos input tipo telefono, damos atributos y añadimos form
    let crearInputTel = document.createElement("input");
    crearInputTel.setAttribute("type", "tel").setAttribute("id", "tlfn").setAttribute("placeholder","Solo dígitos");
    crearForm.append(crearInputTel);

    //creamos input tipo check mañana, damos atributos y añadimos form
    let crearInputCheckMañ = document.createElement("input");
    crearInputCheckMañ.setAttribute("type", "checkbox").setAttribute("id", "mañana");
    crearForm.append(crearInputCheckMañ);

    //creamos label Mañana, damos atributos y añadimos form
    let crearLabelCheckMañ = document.createElement("label");
    crearLabelCheckMañ.setAttribute("for", "mañana");
    crearLabelCheckMañ.textContent = "6-14";
    crearForm.append(crearLabelCheckMañ);

    //creamos input tipo check tarde, damos atributos y añadimos form
    let crearInputCheckTar = document.createElement("input");
    crearInputCheckTar.setAttribute("type", "checkbox").setAttribute("id", "tarde");
    crearForm.append(crearInputCheckTar); 

    //creamos label tarde, damos atributos y añadimos form
    let crearLabelCheckTar = document.createElement("label");
    crearLabelCheckTar.setAttribute("for", "tarde");
    crearLabelCheckMañ.textContent = "14-20";
    crearForm.append(crearLabelCheckTar);

    //creamos input tipo check noche, damos atributos y añadimos form
    let crearInputCheckNoc = document.createElement("input");
    crearInputCheckNoc.setAttribute("type", "checkbox").setAttribute("id", "noche");
    crearForm.append(crearInputCheckNoc);

    //creamos label noche, damos atributos y añadimos form
    let crearLabelCheckNoc = document.createElement("label");
    crearLabelCheckNoc.setAttribute("for", "noche");
    crearLabelCheckNoc.textContent = "20-1";
    crearForm.append(crearLabelCheckNoc);


    let crearInputRadioSi = document.createElement("input");
    crearInputRadioSi.setAttribute("type", "radio").setAttribute("id", "prepagoSi");
    crearForm.append(crearInputRadioSi);

    let crearLabelRadioSi = document.createElement("label");
    crearLabelRadioSi.setAttribute("for", "prepagoSi");
    crearLabelRadioSi.textContent = "Prepago - Si";
    crearForm.append(crearLabelRadioSi);

    let crearInputRadioNo = document.createElement("input");
    crearInputRadioNo.setAttribute("type", "radio").setAttribute("id", "prepagoNo");
    crearForm.append(crearInputRadioNo);

    let crearLabelRadioNo = document.createElement("label");
    crearLabelRadioNo.setAttribute("for", "prepagoNo");
    crearLabelRadioNo.textContent = "Prepago - No";
    crearForm.append(crearLabelRadioNo);


    let crearLabelSelect = document.createElement("label");
    crearLabelSelect.setAttribute("for" , "compañiaTel");
    crearLabelSelect.textContent = "Selecciona una compañía telefónica";
    crearForm.append(crearLabelSelect);

    let crearInputSelect = document.createElement("select");
    crearInputSelect.setAttribute("name", "despleTelefono").setAttribute("id", "compañiaTel");

}