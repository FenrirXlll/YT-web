document.addEventListener('DOMContentLoaded', function() {
    const videoContainer = document.getElementById('video-container');
    const videoWrapper = document.getElementById('video-wrapper');
    const btnAnterior = document.getElementById('anterior');
    const btnSiguiente = document.getElementById('siguiente');
    const btnPausaPlay = document.getElementById('pausaPlay');
    const btnRepetir = document.getElementById('repetir');

    // Lista de URLs de videos
    const videoUrls = [
        "https://youtu.be/DNDXEds4BSA?si=aPR2TmYdWYRdZPaK",
        "https://youtu.be/j8NuPWH0eoY?si=SjnsugoO1_3hs222",
        "https://youtu.be/Yuy9BgUArV0?si=iTjB9NfMtB0AMKa-"
    ];

    // Índice del video actual
    let currentVideoIndex = 0;

    // Estado de la reproducción (pausado o en reproducción)
    let isPlaying = true;

    // Estado del botón "Repetir" (ON o OFF)
    let isRepeating = true;

    // Función para obtener el ID del video desde la URL
    function obtenerVideoId(url) {
        const patterns = [
            /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
            /([a-zA-Z0-9_-]{11})/
        ];

        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match && match[1]) {
                return match[1];
            }
        }
        return null;
    }

    // Función para reproducir un video
    function reproducirVideo(url) {
        console.log('Reproduciendo video con URL:', url);

        // Obtener el ID del video desde la URL
        const videoId = obtenerVideoId(url);

        // Si no se pudo obtener el ID del video, mostrar un mensaje de error
        if (!videoId) {
            alert('No se pudo extraer el ID del video de la URL.');
            return;
        }

        // Crear el iframe
        const iframe = document.createElement('iframe');
        iframe.width = "100%";
        iframe.height = "100%";
        iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`; // Autoplay
        iframe.allowFullscreen = true;

        // Manejar errores de carga del iframe
        iframe.onerror = function() {
            console.error('Error al cargar el iframe:', url);
            alert('Ocurrió un error al cargar el video.');
            siguienteVideo(); // Pasar al siguiente video
        };

        // Evento para pasar al siguiente video al finalizar el actual
        iframe.addEventListener('ended', function() {
            if (isRepeating) {
                siguienteVideo(); // Pasar al siguiente video si "Repetir" está activado
            }
        });

        // Agregar el iframe al contenedor
        videoWrapper.innerHTML = '';
        videoWrapper.appendChild(iframe);

        // Mostrar el contenedor del video
        videoContainer.style.display = 'block';

         // Establecer el estado de reproducción inicial
         isPlaying = true;
         btnPausaPlay.textContent = "Pausa";
    }

    // Función para pasar al siguiente video
    function siguienteVideo() {
        currentVideoIndex++;

        // Si llegamos al final de la lista, volver al principio
        if (currentVideoIndex >= videoUrls.length) {
            currentVideoIndex = 0;
        }

        // Reproducir el siguiente video
        reproducirVideo(videoUrls[currentVideoIndex]);
    }

    // Función para volver al video anterior
    function anteriorVideo() {
        currentVideoIndex--;

        // Si llegamos al principio de la lista, volver al final
        if (currentVideoIndex < 0) {
            currentVideoIndex = videoUrls.length - 1;
        }

        // Reproducir el video anterior
        reproducirVideo(videoUrls[currentVideoIndex]);
    }

    // Evento para el botón "Anterior"
    btnAnterior.addEventListener('click', function() {
        anteriorVideo();
    });

    // Evento para el botón "Siguiente"
    btnSiguiente.addEventListener('click', function() {
        siguienteVideo();
    });

    // Evento para el botón "Pausa/Play"
    btnPausaPlay.addEventListener('click', function() {
        const iframe = videoWrapper.querySelector('iframe');
        if (iframe) {
            if (isPlaying) {
                // Pausar el video
                iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
                btnPausaPlay.textContent = "Reproducir";
            } else {
                // Reproducir el video
                iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
                btnPausaPlay.textContent = "Pausa";
            }
            isPlaying = !isPlaying;
        }
    });

    // Evento para el botón "Repetir"
    btnRepetir.addEventListener('click', function() {
        isRepeating = !isRepeating;
        btnRepetir.textContent = `Repetir: ${isRepeating ? 'ON' : 'OFF'}`;
    });

    // Iniciar la reproducción al cargar la página
    reproducirVideo(videoUrls[currentVideoIndex]);
});

