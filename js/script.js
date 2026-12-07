AFRAME.registerComponent('sentar-cadeira', {
    schema: {
      posicaoAssento: { type: 'vec3', default: { x: 0, y: 1.15, z: -2 } },
      rotacaoAssento: { type: 'vec3', default: { x: 0, y: 0, z: 0 } }
    },
    init: function () {
      this.el.addEventListener('click', () => {
        const jogador = document.querySelector('#rig-jogador');
        jogador.setAttribute('position', this.data.posicaoAssento);
        jogador.setAttribute('rotation', this.data.rotacaoAssento);
      });
    }
  });