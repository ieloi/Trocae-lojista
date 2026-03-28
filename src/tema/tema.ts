export const tema = {
  cores: {
    // Brand Core
    primaria: '#204e2b', // Deep Forest
    primariaContainer: '#386641', // Para destaques e titles hero
    secundaria: '#3d6924', // Leaf
    secundariaContainer: '#baee99', // Fresh feel elements
    
    // Superfícies (Leveling Rule)
    fundo: '#fff8ef', // Creme (Level 0)
    fundoCamadaBaixa: '#fdf3da', // surface_container_low (Level 1)
    fundoCamadaAlta: '#ece2c9', // surface_container_highest
    fundoCard: '#ffffff', // surface_container_lowest (Level 2)
    fundoNavegacao: '#fff8ef', // Creme sólido para total legibilidade
    
    // Tipografia & Icones
    textoPrimario: '#201b0c', // on_surface / on_background
    textoSecundario: '#727970', // outline
    textoBranco: '#ffffff', // on_primary
    
    // Estados
    erro: '#ba1a1a', // Muted Red
    erroContainer: '#ffdad6',
    
    // Decorativos e Linhas
    contornoFantasma: 'rgba(193, 201, 190, 0.2)', // outline_variant a 20%
    brilhoSecundario: 'rgba(186, 238, 153, 0.2)', // blob splash (secondary-container)
    brilhoPrimario: 'rgba(56, 102, 65, 0.1)', // blob splash (primary-container)
    brilhoLogo: 'rgba(32, 78, 43, 0.05)', // glow (primary opacity-5)
  },
  
  espacamento: {
    micro: 8, // Relativo a tailwind 2 (8px internals)
    pequeno: 12, // Relativo a tailwind 3
    padrao: 16, // Relativo a tailwind 4 (16px cards)
    largo: 24, // Relativo a tailwind 6 (24px)
    secao: 40, // 2.5rem - breathing room de design 
    secaoMaior: 64, // Gaps massivos (16)
  },
  
  borderRadius: {
    sm: 8, // O mínimo da regra "Don't use rigid lines"
    md: 24, // 1.5rem - para inputs
    lg: 32, // 2rem - para Cards Gallery
    pill: 9999, // Botões Soft-Touch
  },
  
  tamanho: {
    iconePequeno: 20,
    iconeMedio: 24,
    iconeGrande: 40,
  },
  
  sombras: {
    ambient: {
      shadowColor: '#201b0c',
      shadowOffset: { width: 0, height: 20 },
      shadowOpacity: 0.06, // Como no styleguide box-shadow: 0 20px 40px rgba(32, 27, 12, 0.06)
      shadowRadius: 40,
      elevation: 5,
    },
    flutuante: {
      shadowColor: '#201b0c',
      shadowOffset: { width: 0, height: -10 },
      shadowOpacity: 0.06,
      shadowRadius: 20,
      elevation: 10,
    }
  }
};
