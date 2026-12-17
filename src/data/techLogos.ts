export interface TechLogo {
  id: string;
  name: string;
  logo?: string;
  colored?: boolean;
  /** text badge when no logo file is available */
  abbr?: string;
}

// Ordered by relevance: agents & inference, infrastructure, languages, on-chain.
// Mono logos from simple-icons unless `colored` (see CLAUDE.md).
export const TECH_LOGOS: TechLogo[] = [
  // Agents & inference
  { id: 'claude',       name: 'Claude',       logo: '/assets/logos/claude.svg',       colored: true  },
  { id: 'openclaw',     name: 'OpenClaw',     logo: '/assets/logos/openclaw.svg',     colored: true  },
  { id: 'hermes',       name: 'Hermes Agent', logo: '/assets/logos/hermes-agent.svg'                 },
  { id: 'opencode',     name: 'opencode',     logo: '/assets/logos/opencode.svg'                     },
  { id: 'omp',          name: 'OMP',          logo: '/assets/logos/omp.svg',          colored: true  },
  { id: 'primeintellect', name: 'Prime Intellect', logo: '/assets/logos/primeintellect.svg'          },
  { id: 'apple',        name: 'Apple Silicon', logo: '/assets/logos/apple.svg'                       },
  { id: 'qwen',         name: 'Qwen',         logo: '/assets/logos/qwen.svg'                         },
  { id: 'glm',          name: 'GLM',          logo: '/assets/logos/glm.svg'                          },
  { id: 'openrouter',   name: 'OpenRouter',   logo: '/assets/logos/openrouter.svg'                   },
  { id: 'langfuse',     name: 'Langfuse',     logo: '/assets/logos/langfuse.svg',     colored: true  },

  // Infrastructure & observability
  { id: 'aws',          name: 'AWS',          logo: '/assets/logos/aws.svg',          colored: true  },
  { id: 'terraform',    name: 'Terraform',    logo: '/assets/logos/terraform.svg',    colored: true  },
  { id: 'packer',       name: 'Packer',       logo: '/assets/logos/packer.svg'                       },
  { id: 'docker',       name: 'Docker',       logo: '/assets/logos/docker.svg',       colored: true  },
  { id: 'debian',       name: 'Debian',       logo: '/assets/logos/debian.svg'                       },
  { id: 'nginx',        name: 'nginx',        logo: '/assets/logos/nginx.svg'                        },
  { id: 'opentelemetry', name: 'OpenTelemetry', logo: '/assets/logos/opentelemetry.svg'              },
  { id: 'grafana',      name: 'Grafana',      logo: '/assets/logos/grafana.svg',      colored: true  },
  { id: 'githubactions', name: 'GH Actions',  logo: '/assets/logos/githubactions.svg'                },
  { id: 'gcp',          name: 'GCP',          logo: '/assets/logos/gcp.svg',          colored: true  },

  // Languages & frameworks
  { id: 'typescript',   name: 'TypeScript',   logo: '/assets/logos/typescript.svg'                   },
  { id: 'python',       name: 'Python',       logo: '/assets/logos/python.svg',       colored: true  },
  { id: 'nodejs',       name: 'Node.js',      logo: '/assets/logos/nodedotjs.svg'                    },
  { id: 'react',        name: 'React',        logo: '/assets/logos/react.svg',        colored: true  },
  { id: 'rust',         name: 'Rust',         logo: '/assets/logos/rust.svg'                         },

  // On-chain
  { id: 'solidity',     name: 'Solidity',     logo: '/assets/logos/solidity.svg'                     },
  { id: 'ethereum',     name: 'Ethereum',     logo: '/assets/logos/ethereum.svg'                     },
  { id: 'base',         name: 'Base',         logo: '/assets/logos/base.svg'                         },
  { id: 'foundry',      name: 'Foundry',      logo: '/assets/logos/foundry.png',      colored: true  },
  { id: 'thegraph',     name: 'The Graph',    logo: '/assets/logos/thegraph.svg',     colored: true  },
];
