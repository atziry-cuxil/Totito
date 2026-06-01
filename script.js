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
let aleatorio = Math.floor(Math.random())

let jugadorXX = 0;
let jugadorOO = 0;
let empate = 0;

let botones = document.querySelectorAll('.btn')
let reinicio = document.querySelector('#reinicio')
let mensaje = document.querySelector('#mensaje')
let turno = document.querySelector('.fs-4')
let uno = document.querySelector('#J-uno')
let dos = document.querySelector('#J-dos')
let ambos = document.querySelector('#Ambos')
let reinicioTablero = document.querySelector('#reinicioTablero')

let validacionGanador = () => {
    if (jugador1.length >= 3 || jugador2.length >= 3) {
        for (let i = 0; i < combinacionesGanadoras.length; i++) {

            let jugadorX = [];
            let jugadorO = [];

            for (let subarreglo = 0; subarreglo < 3; subarreglo++) {
                if (jugador1.includes(combinacionesGanadoras[i][subarreglo])) {
                    jugadorX.push(combinacionesGanadoras[i][subarreglo])

                } else if (jugador2.includes(combinacionesGanadoras[i][subarreglo])) {
                    jugadorO.push(combinacionesGanadoras[i][subarreglo])
 
                }
            }

            if (jugadorX.length >= 3) {
                mensaje.textContent = ' ¡¡ Ganador Jugador 1 !!!'//jugador uno
                jugadorXX++
                botones[jugadorX[0]].classList.add('text-danger')
                botones[jugadorX[1]].classList.add('text-danger')
                botones[jugadorX[2]].classList.add('text-danger')
                fin = true;

                break;
            } else if (jugadorO.length >= 3) {
                mensaje.textContent = ' ¡¡ Ganador Jugador 2 !!!'//jugador dos
                jugadorOO++
                botones[jugadorO[0]].classList.add('text-danger')
                botones[jugadorO[1]].classList.add('text-danger')
                botones[jugadorO[2]].classList.add('text-danger')
                fin = true;
                break;
            }
            jugadorO = [];
            jugadorX = [];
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
                    turno.textContent = 'Turno: Jugador O'
                    event.target.classList.add('bg-warning')

                    if (!jugador1.includes(parseInt(event.target.id))) {
                        jugador1.push(parseInt(event.target.id))
                    }
                } else {
                    event.target.textContent = "O"
                    if (!jugador2.includes(parseInt(event.target.id))) {
                        jugador2.push(parseInt(event.target.id))
                    }
                    turno.textContent = 'Turno: Jugador X'
                }
                validacionGanador()
                if (contadorTurnos == 9 && fin == false) {
                    mensaje.textContent = 'Empate ente jugadores'
                    empate++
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
    turno.textContent = 'Turno: '
    botones.forEach(btn => btn.classList.remove('bg-warning'))
    botones.forEach(btn => btn.classList.remove('text-warning-emphasis'))
    botones.forEach(btn => btn.classList.remove('text-danger'))
    uno.textContent = 'Jugador 1: ' + jugadorXX
    dos.textContent = 'Jugador 2: ' + jugadorOO
    ambos.textContent = 'Empates: ' + empate
})
reinicioTablero.addEventListener('click', (event) => {
    jugadorXX = 0;
    jugadorOO = 0;
    empate = 0;
    uno.textContent = 'Jugador 1: ' + jugadorXX
    dos.textContent = 'Jugador 2: ' + jugadorOO
    ambos.textContent = 'Empates: ' + empate
})

