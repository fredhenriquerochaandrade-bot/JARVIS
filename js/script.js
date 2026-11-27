
// Selecionando os elementos do HTML
const command = document.getElementById("command");
const send = document.getElementById("send");
const response = document.getElementById("response");

// Função principal do Jarvis
function processCommand() {

    const text = command.value.toLowerCase().trim();

    let answer = "";

    // Verifica se o campo está vazio
    if (text === "") {
        return;
    }
playSound(850, 0.12);
    // Comandos do assistente
    

if (/^(?:jarvis[,\s]*)?(anote|lembre que|guarde)\b/i.test(text)) {

    const note = command.value
        .replace(/^\s*jarvis[,\s]*/i, "")
        .replace(/^(anote|lembre que|guarde)\s*/i, "")
        .replace(/^que\s+/i, "")
        .trim();

    if (note) {

        const saved = addNote(note);

        answer = saved
            ? "Informação armazenada com sucesso, senhor."
            : "Anotação registrada, mas não consegui salvá-la permanentemente.";

    } else {

        answer = "O que deseja que eu anote, senhor?";

    }

} else if (text.includes("minhas anotações") ||
           text.includes("mostre a memória")) {

    if (notes.length === 0) {

        answer = "Não existem informações armazenadas, senhor.";

    } else {

        answer = "Suas anotações são: " + notes.join(". ");

    }

} else if (text.includes("pesquise") || text.includes("pesquisar")) {


    const search = text
        .replace("jarvis", "")
        .replace("pesquise", "")
        .replace("pesquisar", "")
        .replace(/^[,\s]+/, "")
        .trim();

    if (search) {

        answer = `Certamente, senhor. Pesquisando por ${search}.`;

        window.open(
            "https://www.google.com/search?q=" +
            encodeURIComponent(search),
            "_blank",
            "noopener,noreferrer"
        );

    } else {

        answer = "O que deseja pesquisar, senhor?";

    }

} else if (text.includes("quanto é") ||
           text.includes("calcule") ||
           text.includes("calcular")) {

    answer = calculate(text);

} else if (text.includes("horas")) {


        const time = new Date().toLocaleTimeString("pt-BR");

        answer = `Senhor, agora são ${time}.`;

    } else if (text.includes("data") || text.includes("dia é hoje")) {

        const date = new Date().toLocaleDateString("pt-BR");

        answer = `Senhor, hoje é ${date}.`;

    } else if (text.includes("quem é você")) {

        answer = "Sou J.A.R.V.I.S., seu assistente virtual pessoal.";

    } else if (text.includes("youtube")) {

        answer = "Certamente, senhor. Abrindo o YouTube.";

        window.open("https://www.youtube.com", "_blank", "noopener,noreferrer");

    } else if (text.includes("google")) {

        answer = "Abrindo o Google, senhor.";

        window.open("https://www.google.com", "_blank", "noopener,noreferrer");

    
} else if (text.includes("github")) {

    answer = "Abrindo o GitHub, senhor.";
    window.open("https://github.com", "_blank");

} else if (text.includes("spotify")) {

    answer = "Abrindo o Spotify, senhor.";
    window.open("https://open.spotify.com", "_blank");

} else if (text.includes("netflix")) {

    answer = "Abrindo a Netflix, senhor.";
    window.open("https://www.netflix.com", "_blank");

} else if (text.includes("criador") ||
           text.includes("quem te criou")) {

    answer = "Fui desenvolvido por Fred Henrique Rocha Andrade.";

} else if (text.includes("o que você pode fazer")) {

    answer = "Posso realizar pesquisas, cálculos matemáticos, informar horários, datas e abrir sites, senhor.";

} else if (text.includes("como você está")) {

    answer = "Todos os meus sistemas estão operacionais, senhor. Obrigado por perguntar.";

} else if (text.includes("status")) {


        answer = "Interface online. Sistema operacional.";

    } else if (text.includes("bom dia")) {

        answer = "Bom dia, senhor. Em que posso ajudá-lo?";

    } else if (text.includes("boa tarde")) {

        answer = "Boa tarde, senhor. Estou à sua disposição.";

    } else if (text.includes("boa noite")) {

        answer = "Boa noite, senhor. Como posso ajudá-lo?";

    } else if (text.includes("obrigado")) {

        answer = "Sempre à disposição, senhor.";

    } else if (text.includes("olá") || text.includes("oi")) {

        answer = "Olá, senhor. Como posso ajudá-lo?";

    } else {

        answer = "Desculpe, senhor. Ainda não reconheço esse comando.";

    }

    // Exibe a resposta na tela
// Exibe a resposta
response.textContent = answer;

// Registra a conversa
addHistory(command.value, answer);

// Faz o Jarvis falar
speak(answer);

// Limpa o campo de texto
command.value = "";
}

// Executa o comando ao clicar no botão
send.addEventListener("click", processCommand);

// Executa o comando ao pressionar Enter
command.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        processCommand();
    }

});

// RECONHECIMENTO DE VOZ

const microphone = document.getElementById("microphone");
const statusSystem = document.getElementById("status");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {

    const recognition = new SpeechRecognition();

    recognition.lang = "pt-BR";
    recognition.continuous = false;
    recognition.interimResults = false;

    // Ativa o microfone
    microphone.addEventListener("click", function() {

        try {
            recognition.start();
        } catch (error) {
            console.log(error);
        }

    });

    // Quando começa a escutar
    recognition.onstart = function() {

        statusSystem.textContent = "Ouvindo...";
        response.textContent = "Estou ouvindo, senhor.";

        document.body.classList.add("listening");

    };

    // Quando reconhece a voz
    recognition.onresult = function(event) {

        const transcript = event.results[0][0].transcript;

        command.value = transcript;

        processCommand();

    };

    // Quando termina de escutar
    recognition.onend = function() {

        statusSystem.textContent = "Sistema Online";

        document.body.classList.remove("listening");

    };

    // Caso aconteça algum erro
    recognition.onerror = function(event) {

        response.textContent = "Não consegui ouvi-lo, senhor. Tente novamente.";

        console.log(event.error);

    };

} else {

    microphone.disabled = true;

    response.textContent = "Seu navegador não suporta reconhecimento de voz.";

}

// SISTEMA DE VOZ DO JARVIS

function speak(text) {

    // Interrompe falas anteriores
    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "pt-BR";
    speech.rate = 0.9;
    speech.pitch = 0.8;
    speech.volume = 1;

    // Seleciona uma voz em português
    const voices = window.speechSynthesis.getVoices();

    const voice = voices.find(v =>
        v.lang === "pt-BR" &&
        /Daniel|Antonio|Antônio/i.test(v.name)
    ) || voices.find(v => v.lang === "pt-BR");

    if (voice) {
        speech.voice = voice;
    }

    // Quando começa a falar
    speech.onstart = function() {

        document.body.classList.add("speaking");

        statusSystem.textContent = "Falando...";

    };

    // Quando termina de falar
    speech.onend = function() {

        document.body.classList.remove("speaking");

        statusSystem.textContent = "Sistema Online";

    };

    // Caso aconteça algum erro
    speech.onerror = function() {

        document.body.classList.remove("speaking");

        statusSystem.textContent = "Sistema Online";

    };

    window.speechSynthesis.speak(speech);

}

// PAINEL DE INFORMAÇÕES DO SISTEMA

// Relógio e calendário
function updateClock() {

    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString("pt-BR");

    document.getElementById("date").textContent =
        now.toLocaleDateString("pt-BR");

}

updateClock();

// Atualiza a cada segundo
setInterval(updateClock, 1000);


// Informações do dispositivo
document.getElementById("platform").textContent =
    navigator.userAgentData?.platform ||
    navigator.platform ||
    "Desconhecida";

document.getElementById("processor").textContent =
    navigator.hardwareConcurrency || "Indisponível";


// Verifica a conexão
function updateConnection() {

    const connection =
        document.getElementById("connection");

    if (navigator.onLine) {

        connection.textContent = "ONLINE";
        connection.className = "online";

    } else {

        connection.textContent = "OFFLINE";
        connection.className = "offline";

    }

}

updateConnection();

window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);


// Verifica os módulos disponíveis
function updateModule(id, available) {

    const module = document.getElementById(id);

    module.textContent = available
        ? "DISPONÍVEL"
        : "INDISPONÍVEL";

    module.className = available
        ? "online"
        : "offline";

}

// Reconhecimento de voz
updateModule("voice-module", Boolean(
    window.SpeechRecognition ||
    window.webkitSpeechRecognition
));

// Síntese de voz
updateModule("speech-module",
    "speechSynthesis" in window
);

// Armazenamento local
let memoryAvailable = false;

try {

    localStorage.setItem("jarvis_test", "ok");
    localStorage.removeItem("jarvis_test");

    memoryAvailable = true;

} catch (error) {

    console.log("Memória local indisponível.");

}

updateModule("memory-module", memoryAvailable);

// SISTEMA DE CÁLCULOS MATEMÁTICOS

function calculate(text) {

    const expression = text
        .replace(/,/g, ".")
        .replace(/mais/g, "+")
        .replace(/menos/g, "-")
        .replace(/multiplicado por|vezes|x/g, "*")
        .replace(/dividido por/g, "/");

    const match = expression.match(
        /(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)/
    );

    if (!match) {
        return "Não consegui interpretar o cálculo, senhor.";
    }

    const number1 = Number(match[1]);
    const operator = match[2];
    const number2 = Number(match[3]);

    let result;

    switch (operator) {

        case "+":
            result = number1 + number2;
            break;

        case "-":
            result = number1 - number2;
            break;

        case "*":
            result = number1 * number2;
            break;

        case "/":

            if (number2 === 0) {
                return "Não é possível dividir por zero, senhor.";
            }

            result = number1 / number2;
            break;

    }

    return `O resultado é ${result.toLocaleString("pt-BR", {
        maximumFractionDigits: 10
    })}, senhor.`;

}

// SISTEMA DE MEMÓRIA DO JARVIS

function loadData(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

let notes = loadData("jarvis_notes");
let history = loadData("jarvis_history");

// Salva os dados no navegador
function saveData() {
    try {
        localStorage.setItem(
            "jarvis_notes",
            JSON.stringify(notes)
        );

        localStorage.setItem(
            "jarvis_history",
            JSON.stringify(history)
        );

        return true;

    } catch (error) {
        console.error("Erro ao salvar:", error);
        return false;
    }
}

// Exibe as anotações
function renderNotes() {

    const list = document.getElementById("notes-list");

    list.innerHTML = "";

    if (notes.length === 0) {
        list.textContent = "Nenhuma informação armazenada.";
        return;
    }

    notes.forEach(function(note, index) {

        const item = document.createElement("li");

        item.textContent = `${index + 1} — ${note}`;

        list.appendChild(item);

    });

}

// Adiciona uma anotação
function addNote(note) {

    notes.push(note);

    const saved = saveData();

    renderNotes();

    return saved;

}

// Exibe o histórico
function renderHistory() {

    const list = document.getElementById("history-list");

    list.innerHTML = "";

    if (history.length === 0) {
        list.textContent = "Nenhuma conversa registrada.";
        return;
    }

    [...history].reverse().forEach(function(item) {

        const div = document.createElement("div");

        div.className = "history-item";

        const user = document.createElement("p");
        user.textContent = "Você: " + item.command;

        const jarvis = document.createElement("p");
        jarvis.textContent = "Jarvis: " + item.answer;

        const time = document.createElement("small");
        time.textContent = item.time;

        div.append(user, jarvis, time);

        list.appendChild(div);

    });

}

// Registra uma conversa
function addHistory(commandText, answerText) {

    history.push({
        command: commandText,
        answer: answerText,
        time: new Date().toLocaleString("pt-BR")
    });

    // Limita o histórico a 100 conversas
    if (history.length > 100) {
        history.shift();
    }

    saveData();

    renderHistory();

}

// Limpa as anotações
document.getElementById("clear-notes")
    .addEventListener("click", function() {

        if (confirm("Deseja apagar todas as anotações?")) {

            notes = [];

            saveData();
            renderNotes();

            response.textContent = "Memória limpa, senhor.";
            speak(response.textContent);

        }

    });

// Limpa o histórico
document.getElementById("clear-history")
    .addEventListener("click", function() {

        if (confirm("Deseja apagar todo o histórico?")) {

            history = [];

            saveData();
            renderHistory();

            response.textContent = "Histórico apagado, senhor.";
            speak(response.textContent);

        }

    });

// Carrega os dados ao abrir o site
renderNotes();
renderHistory();

// SISTEMA DE EFEITOS SONOROS

let audioContext;

function playSound(frequency = 600, duration = 0.15) {

    try {

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) return;

        if (!audioContext) {
            audioContext = new AudioContextClass();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume().catch(console.error);
        }

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        const now = audioContext.currentTime;

        gain.gain.setValueAtTime(0.08, now);

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            now + duration
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start(now);
        oscillator.stop(now + duration);

    } catch (error) {
        console.log("Áudio indisponível:", error);
    }

}

// Som de inicialização

function startupSound() {

    playSound(400, 0.2);

    setTimeout(() => playSound(600, 0.2), 200);

    setTimeout(() => playSound(800, 0.2), 400);

    setTimeout(() => playSound(1200, 0.4), 600);

}

// INICIALIZAÇÃO DO JARVIS

const bootScreen = document.getElementById("boot-screen");
const bootStatus = document.getElementById("boot-status");
const loadingProgress = document.getElementById("loading-progress");
const startSystem = document.getElementById("start-system");

startSystem.addEventListener("click", function() {

    startSystem.disabled = true;
    startSystem.textContent = "INICIALIZANDO...";

    startupSound();

    const stages = [
        "Inicializando núcleo central...",
        "Carregando sistema de voz...",
        "Preparando módulo de memória...",
        "Ativando interface digital...",
        "Sistema inicializado."
    ];

    let stage = 0;

    const loading = setInterval(function() {

        bootStatus.textContent = stages[stage];

        loadingProgress.style.width =
            ((stage + 1) / stages.length * 100) + "%";

        playSound(500 + stage * 150);

        stage++;

        if (stage === stages.length) {

            clearInterval(loading);

            setTimeout(function() {

                bootScreen.classList.add("hidden");

                setTimeout(function() {
                    bootScreen.style.display = "none";
                }, 1000);

                welcomeMessage();

            }, 800);

        }

    }, 800);

});

// SAUDAÇÃO AUTOMÁTICA

function welcomeMessage() {

    const hour = new Date().getHours();

    let greeting;

    if (hour < 12) {

        greeting = "Bom dia";

    } else if (hour < 18) {

        greeting = "Boa tarde";

    } else {

        greeting = "Boa noite";

    }

    const message = greeting +
        ", senhor. Sistema inicializado. Estou à sua disposição.";

    response.textContent = message;

    speak(message);

}
