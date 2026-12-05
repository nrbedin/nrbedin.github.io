import type { FeaturedProject, StudyProject } from './types'

// Projetos de exemplo. Troque `published` para true
// quando o repositório estiver público, com README e testes.
export const featuredProjects: FeaturedProject[] = [
  {
    id: 'intl-phone-number-countries',
    name: 'intl_phone_number_countries',
    description:
      'Campo de telefone internacional para Flutter, publicado no pub.dev: seletor de país, máscara enquanto digita, validação e parsing. Fork do intl_phone_number_input (MIT) que acrescenta o modo somente leitura (readOnly), criado para uma necessidade de produção.',
    stack: ['Dart', 'Flutter', 'dlibphonenumber'],
    repo: 'https://github.com/nrbedin/intl_phone_number_countries',
    pubdev: 'https://pub.dev/packages/intl_phone_number_countries',
    status: 'estável',
    published: true,
  },
  {
    id: 'pos-payment-kit',
    name: 'pos_payment_kit',
    description:
      'Plugin Flutter com lado nativo em Java que dá ao app uma única API de pagamento para terminais POS Android. Cada gateway é um adapter nativo (dois simulados: um SDK bloqueante e um por callbacks), com regras comuns de concorrência, timeout e erros, e mensagens do terminal ao vivo por EventChannel. O app de exemplo mostra a arquitetura em camadas (presentation, domain e data) com flutter_modular e MobX, em português e inglês, com testes em todas as camadas.',
    stack: ['Flutter', 'Dart', 'Java', 'Platform Channels', 'flutter_modular', 'MobX'],
    repo: 'https://github.com/nrbedin/pos_payment_kit',
    status: 'estável',
    published: true,
  },
  {
    id: 'pix-brcode',
    name: 'pix_brcode',
    description:
      'Pacote Dart puro, sem dependências, que gera, interpreta e valida o BR Code do Pix (padrão EMV QRCPS): payload estático e dinâmico, CRC16, validação de campos e de chaves Pix. Inclui um CLI e um app Flutter de exemplo, em camadas com flutter_modular e MobX, que gera, compartilha e lê QR Codes Pix.',
    stack: ['Dart', 'Flutter', 'Pix', 'EMV', 'flutter_modular', 'MobX'],
    repo: 'https://github.com/nrbedin/pix_brcode',
    status: 'em evolução',
    published: true,
  },
  {
    id: 'iot-sensor-dashboard',
    name: 'iot-sensor-dashboard',
    description:
      'Monitoramento IoT em tempo real: sensores simulados de temperatura, umidade e porta publicam via MQTT, uma API Fastify em camadas grava no PostgreSQL com Prisma, abre e fecha alertas por limite configurável e envia tudo por WebSocket a um dashboard React com gráficos e tema claro e escuro. Swagger/OpenAPI, logs estruturados e health checks; sobe com um comando (npm run dev:all ou docker compose), testado no CI.',
    stack: ['Node.js', 'TypeScript', 'Fastify', 'MQTT', 'PostgreSQL', 'Prisma', 'React', 'Docker'],
    repo: 'https://github.com/nrbedin/iot-sensor-dashboard',
    status: 'em evolução',
    published: true,
  },
  {
    id: 'nrbedin-github-io',
    name: 'nrbedin.github.io',
    description:
      'Este portfólio: página única em React 19 e TypeScript (strict), com HTML pré-renderizado no build, tema claro e escuro, diagramas em SVG acessíveis e SEO com Open Graph e JSON-LD. ESLint com regras de acessibilidade, Prettier, testes com Vitest e Testing Library, e CI que verifica e publica no GitHub Pages a cada push.',
    stack: ['React', 'TypeScript', 'Vite', 'CSS Modules', 'Vitest', 'GitHub Actions'],
    repo: 'https://github.com/nrbedin/nrbedin.github.io',
    status: 'estável',
    published: true,
  },
]

export const studyProjectsIntro = 'Projetos desenvolvidos durante a formação em Flutter.'

export const studyProjects: StudyProject[] = [
  {
    name: 'Delivery Bida',
    description:
      'Backoffice de pedidos de delivery em Flutter Web, com MVC e os padrões Repository e Service.',
    stack: ['Flutter Web', 'Flutter Modular', 'MobX'],
    repo: 'https://github.com/nrbedin/deliverybida',
  },
  {
    name: 'OhMyDog',
    description: 'App para petshop com agendamento de serviços.',
    stack: ['Flutter', 'Flutter Modular', 'MobX'],
    repo: 'https://github.com/nrbedin/ohmydog',
  },
  {
    name: 'Loja Virtual',
    description: 'App de e-commerce de fast food: login, carrinho e status de entrega.',
    stack: ['Flutter', 'Dart'],
    repo: 'https://github.com/nrbedin/lojaVirtual',
  },
]

export function publishedProjects(projects: FeaturedProject[] = featuredProjects) {
  return projects.filter((project) => project.published)
}
