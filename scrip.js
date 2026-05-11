let inicioofertas = [];
function agregar(idtitu, idprecio, iddescuento) {
    // Tomar el precio de la tarjeta
    let precio = parseFloat(document.getElementById(idprecio).innerText);
    let titu = document.getElementById(idtitu).innerText;
    let descuento = parseFloat(document.getElementById(iddescuento).innerText);

    //sacamos el precio con descuento
    let preciofinal = precio - (precio * descuento / 100);

    // Insertar el precio en el modal
    document.getElementById("titulocomprainicio").innerText = titu;
    document.getElementById("mensajecomprainicio").innerText =
        "Producto adquirido con precio: " + precio +
        "\nDescuento :" + descuento + "%" +
        "\nPrecio con descuento seria :" + preciofinal.toFixed(2)
        ;

    //creacion de factura en modal
    inicioofertas.push({ nom: titu, precio: preciofinal })
    datos = "";
    tot = 0;

    for (let index = 0; index < inicioofertas.length; index++) {
        datos = datos +
            inicioofertas[index].nom + " S/." +
            inicioofertas[index].precio.toFixed(2) + "<br>"
            ;
        tot=tot+inicioofertas[index].precio;
    }
    //se inserta datos a modal de la factura
    document.getElementById("iniciocuerpomsj").innerHTML=datos;
    document.getElementById("iniciocuerpomsjtot").innerHTML="Total de compra : S/."+tot.toFixed(2);
    
    
    // Mostrar el modal
    var modal = new bootstrap.Modal(document.getElementById('iniciomodal'));
    modal.show();
}

let productosseleccionados = [];

function agregarproducto(idtitu, idprecio) {
    // Tomar el precio de la tarjeta
    let precio = parseFloat(document.getElementById(idprecio).innerText);
    let titu = document.getElementById(idtitu).innerText;

    //El método push() en JavaScript se usa para agregar un nuevo elemento al final de un arreglo
    //agregamos productos en el arreglo
    productosseleccionados.push({ nombre: titu, precio: precio })
    //Nombre: es simplemente un texto que identifica el producto (ejemplo: Canon Maxify GX-7110).
    //Precio: es un número que indica cuánto cuesta ese producto (ejemplo: 500).

    //llenamos el modal
    let contenido = "";
    let total = 0;

    for (let i = 0; i < productosseleccionados.length; i++) {
        contenido = contenido +
            productosseleccionados[i].nombre + " -S/. " +
            productosseleccionados[i].precio.toFixed(2) + "<br>";
        total = total + productosseleccionados[i].precio;//vamos acumulando la suma de precios.
    }

    // Insertar contenido al modal
    document.getElementById("listacompras").innerHTML = contenido;
    document.getElementById("totalcompra").innerHTML = "Total de compra = S/." + total.toFixed(2);

    // Mostrar el modal
    var modal = new bootstrap.Modal(document.getElementById('prodmodal'));
    modal.show();
}

function msjcontactanoes(idnom, idape, idtel, idcorreo, idmsj) {
    // Tomar el precio de la tarjeta

    let nombre = document.getElementById(idnom).value;
    let apellido = document.getElementById(idape).value;
    let telefono = document.getElementById(idtel).value;
    let correo = document.getElementById(idcorreo).value;
    let mensaje = document.getElementById(idmsj).value;


    // Insertar el precio en el modal
    document.getElementById("iddatos").innerText = "Datos del cliente :" + nombre + " " + apellido;
    document.getElementById("idtel").innerText = "Nro de telefono " + telefono;
    document.getElementById("idcorreo").innerText = "Se envio al correo : " + correo;
    document.getElementById("idmensaje").innerText = "Se envia mensaje :" + mensaje +
        "\nSE ENVIO CORRECTAMENTE !!";


    // Mostrar el modal
    var modal = new bootstrap.Modal(document.getElementById('contactanosmodal'));
    modal.show();
}
