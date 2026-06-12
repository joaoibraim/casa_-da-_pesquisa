// Inicializando as partículas no container com ID "particles-js"
particlesJS("particles-js", {
  particles: {
    number: {
      value: 80, // Quantidade de partículas
      density: {
        enable: true,
        value_area: 800,
      },
    },
    color: {
      value: "#ffffff", // Cor das partículas
    },
    shape: {
      type: "circle", // Forma das partículas
      stroke: {
        width: 0,
        color: "#000000",
      },
    },
    opacity: {
      value: 0.5, // Transparência das partículas
      random: false,
      anim: {
        enable: true,
        speed: 1,
        opacity_min: 0.1,
      },
    },
    size: {
      value: 3, // Tamanho das partículas
      random: true,
      anim: {
        enable: true,
        speed: 4,
        size_min: 0.1,
      },
    },
    line_linked: {
      enable: true,
      distance: 150, // Distância entre as partículas para se conectarem
      color: "#ffffff",
      opacity: 0.4,
      width: 1,
    },
    move: {
      enable: true,
      speed: 2,
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false,
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: {
        enable: true,
        mode: "repulse",
      },
      onclick: {
        enable: true,
        mode: "push",
      },
    },
  },
  retina_detect: true,
});
