function enviarWhatsapp(event) {
      event.preventDefault();
      const form = event.target;
      const nome = form.name.value.trim();
      const email = form.email.value.trim();
      const empresa = form.company.value.trim();
      const mensagem = form.message.value.trim();
      const telefone = "5521980599371";
      const texto = `Olá Endless, vim pelo site e gostaria de solicitar um Orçamento.\n\n👤 Nome: ${nome}\n📧 E-mail: ${email}\n🏢 Empresa / Site: ${empresa || "Não informado"}\n📝 Descrição: ${mensagem || "Não informado"}`;
      window.location.href = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;
    }

document.getElementById('year').innerText = new Date().getFullYear();

const services = [
  {
    id: "01 / DEV",
    title: "Desenvolvimento Sob Medida",
    desc: "Web, mobile e APIs escaláveis com CI/CD.",
    color: "indigo",
    icon: "https://cdn.lordicon.com/yvaxaowk.json",
    items: ["Backend & Frontend", "APIs REST / GraphQL", "Testes automatizados"]
  },
  {
    id: "02 / CLOUD",
    title: "Infra & Cloud",
    desc: "Infraestrutura resiliente e segura em nuvem.",
    color: "cyan",
    icon: "https://cdn.lordicon.com/kikjlzqr.json",
    items: ["Infraestrutura", "Monitoramento", "Segurança Cloud"]
  },
  {
    id: "03 / DATA",
    title: "Automação & Data",
    desc: "Automação e dados para decisões estratégicas.",
    color: "amber",
    icon: "https://cdn.lordicon.com/xqdfobxg.json",
    items: ["Automação", "Dashboards", "BI"]
  },
  {
    id: "04 / SEC",
    title: "Segurança & Compliance",
    desc: "Proteção, auditoria e conformidade.",
    color: "emerald",
    icon: "https://cdn.lordicon.com/fgxwhgfp.json",
    items: ["Pen Tests", "Hardening", "Auditoria"]
  },
  {
    id: "05 / FÍSICO",
    title: "Segurança Eletrônica",
    desc: "Controle de acesso e monitoramento.",
    color: "indigo",
    icon: "https://cdn.lordicon.com/ugllxeyl.json",
    items: ["Acesso facial", "Automação residencial", "Controle físico"]
  },
  {
    id: "06 / CFTV",
    title: "CFTV",
    desc: "Monitoramento inteligente 24/7.",
    color: "cyan",
    icon: "https://cdn.lordicon.com/wsaaegar.json",
    items: ["Câmeras inteligentes", "Monitoramento", "Integração"]
  },
  {
    id: "07 / MANUT",
    title: "Manutenção",
    desc: "Atendimento rápido com foco em estabilidade operacional.",
    color: "amber",
    icon: "https://cdn.lordicon.com/fwkrbvja.json"
  },
  {
    id: "08 / INFRA",
    title: "Infraestrutura de TI",
    desc: "Arquiteturas robustas para crescimento sustentável.",
    color: "indigo",
    icon: "https://cdn.lordicon.com/edcgvlnw.json"
  },

  {
    id: "09 / Marketing & Tráfego",
    title: "Marketing Digital",
    desc: "Estratégias de marketing para impulsionar sua presença online.",
    color: "emerald",
    icon: "https://cdn.lordicon.com/vgkqjvqk.json"
  }
];

function renderServices() {
  const container = document.getElementById("services-container");

  container.innerHTML = services.map(service => `
    <div class="service-card">
      
      <div class="icon-wrap bg-${service.color}-500/10">
        <lord-icon src="${service.icon}" trigger="loop"
          class="w-7 h-7"></lord-icon>
      </div>

      <span class="mono text-xs text-${service.color}-500 mb-2 block">
        ${service.id}
      </span>

      <h3 class="text-white-100 font-semibold">
        ${service.title}
      </h3>

      <p class="mt-2 text-sm text-white-500">
        ${service.desc}
      </p>

      ${
        service.items
          ? `<ul class="mt-3 text-xs text-slate-500 mono space-y-1">
              ${service.items.map(i => `<li>${i}</li>`).join("")}
            </ul>`
          : ""
      }

    </div>
  `).join("");
}

renderServices();
