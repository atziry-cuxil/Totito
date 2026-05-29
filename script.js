const combinacionesGanadoras = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]
let jugador1 = [];
let jugador2 = [];
let ocupado = [];
let contadorTurnos = 0;
let fin = false;

let botones = document.querySelectorAll('.btn')
let reinicio = document.querySelector('#reinicio')
let mensaje = document.querySelector('#mensaje')

let validacionGanador = () => {
    if (jugador1.length >= 3 || jugador2.length >= 3) {
        for (let i = 0; i < combinacionesGanadoras.length; i++) {

            // let jugadorX = 0;
            // let jugadorO = 0;
            let jugadorX = [];
            let jugadorO = [];

            for (let subarreglo = 0; subarreglo < 3; subarreglo++) {
                if (jugador1.includes(combinacionesGanadoras[i][subarreglo])) {
                    jugadorX.push(combinacionesGanadoras[i][subarreglo])
                    //jugadorX++
                } else if (jugador2.includes(combinacionesGanadoras[i][subarreglo])) {
                    jugadorO.push(combinacionesGanadoras[i][subarreglo])
                    //jugadorO++
                }
            }

            if (jugadorX.length >= 3) {
                mensaje.textContent = ' ¡¡¡ Ganador Jugador 1 !!!'//jugador uno
                fin = true;
                
                break;
            } else if (jugadorO.length >= 3) {
                mensaje.textContent = ' ¡¡¡ Ganador Jugador 2 !!!'//jugador dos
                fin = true;
                break;
            }

            jugadorO = [];
            jugadorX = [];
            //jugadorO = 0;
            //jugadorX = 0;
        }
    }
}

for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener('click', (event) => {
        if (!fin) {
            if (!ocupado.includes(event.target.id)) {
                contadorTurnos++
                ocupado.push(event.target.id)
                if (contadorTurnos % 2 == 0) {
                    event.target.textContent = "x"
                    if (!jugador1.includes(parseInt(event.target.id))) {
                        jugador1.push(parseInt(event.target.id))
                    }
                } else {
                    event.target.textContent = "O"
                    if (!jugador2.includes(parseInt(event.target.id))) {
                        jugador2.push(parseInt(event.target.id))
                    }
                }
                validacionGanador()
                if (contadorTurnos == 9 && fin == false) {
                    mensaje.textContent = 'Empate ente jugadores'
                }
            }
        }
    })
}

reinicio.addEventListener('click', (event) => {
    jugador1 = [];
    jugador2 = [];
    ocupado = [];
    contadorTurnos = 0
    botones.forEach(btn => btn.textContent = '')
    mensaje.textContent = ''
    fin = false;
})

