function enviarWhatsapp(event) {
  event.preventDefault();

  const form = event.target;
  const nome = form.name.value.trim();
  const email = form.email.value.trim();
  const empresa = form.company.value.trim();
  const mensagem = form.message.value.trim();
  const telefone = "5521980599371";

  const texto = `Olá Endless, vim pelo site e gostaria de solicitar um orçamento.

Nome: ${nome}
E-mail: ${email}
Empresa / Site: ${empresa || "Não informado"}
Descrição: ${mensagem || "Não informado"}`;

  window.location.href = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;
}

document.getElementById("year").innerText = new Date().getFullYear();

const services = [
  {
    id: "01 / DEV",
    title: "Desenvolvimento Sob Medida",
    desc: "Sites, sistemas, aplicativos e APIs pensados para a rotina real da empresa.",
    color: "indigo",
    icon: "https://cdn.lordicon.com/yvaxaowk.json",
    items: ["Backend & Frontend", "APIs REST / GraphQL", "Testes automatizados"]
  },
  {
    id: "02 / CLOUD",
    title: "Infra & Cloud",
    desc: "Ambientes estáveis, monitorados e preparados para crescer com segurança.",
    color: "cyan",
    icon: "https://cdn.lordicon.com/kikjlzqr.json",
    items: ["Infraestrutura", "Monitoramento", "Segurança Cloud"]
  },
  {
    id: "03 / DATA",
    title: "Automação & Dados",
    desc: "Fluxos automatizados e indicadores para reduzir retrabalho e acelerar decisões.",
    color: "amber",
    icon: "https://cdn.lordicon.com/xqdfobxg.json",
    items: ["Automação", "Dashboards", "BI"]
  },
  {
    id: "04 / SEC",
    title: "Segurança & Compliance",
    desc: "Proteção, auditoria e boas práticas para diminuir riscos operacionais.",
    color: "emerald",
    icon: "https://cdn.lordicon.com/fgxwhgfp.json",
    items: ["Hardening", "Auditoria", "Boas práticas"]
  },
  {
    id: "05 / FÍSICO",
    title: "Segurança Eletrônica",
    desc: "Controle de acesso, monitoramento e automação para ambientes físicos.",
    color: "indigo",
    icon: "https://cdn.lordicon.com/ugllxeyl.json",
    items: ["Acesso facial", "Automação residencial", "Controle físico"]
  },
  {
    id: "06 / CFTV",
    title: "CFTV",
    desc: "Projetos de câmeras e monitoramento com instalação e suporte técnico.",
    color: "cyan",
    icon: "https://cdn.lordicon.com/wsaaegar.json",
    items: ["Câmeras inteligentes", "Monitoramento", "Integração"]
  },
  {
    id: "07 / MANUT",
    title: "Manutenção",
    desc: "Atendimento rápido para manter equipamentos, rede e sistemas em operação.",
    color: "amber",
    icon: "https://cdn.lordicon.com/fwkrbvja.json"
  },
  {
    id: "08 / INFRA",
    title: "Infraestrutura de TI",
    desc: "Cabeamento, rede, computadores e arquitetura técnica para empresas.",
    color: "indigo",
    icon: "https://cdn.lordicon.com/edcgvlnw.json"
  },
  {
    id: "09 / MARKETING",
    title: "Marketing Digital",
    desc: "Estratégias para presença online, campanhas e geração de oportunidades.",
    color: "emerald",
    icon: "https://cdn.lordicon.com/vgkqjvqk.json"
  }
];

function renderServices() {
  const container = document.getElementById("services-container");

  container.innerHTML = services.map(service => `
    <div class="service-card">
      <div class="icon-wrap bg-${service.color}-500/10">
        <lord-icon src="${service.icon}" trigger="loop" class="w-7 h-7"></lord-icon>
      </div>

      <span class="mono text-xs text-${service.color}-500 mb-2 block">${service.id}</span>

      <h3 class="text-slate-100 font-semibold">${service.title}</h3>

      <p class="mt-2 text-sm text-slate-400">${service.desc}</p>

      ${
        service.items
          ? `<ul class="mt-3 text-xs text-slate-500 mono space-y-1">
              ${service.items.map(item => `<li>${item}</li>`).join("")}
            </ul>`
          : ""
      }
    </div>
  `).join("");
}

renderServices();
