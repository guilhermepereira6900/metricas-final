export default function TimelineMetricasQualidadeSoftware() {
  const eventos = [
    {
      ano: '1968',
      titulo: 'Crise do Software',
      descricao:
        'Durante a Conferência da OTAN sobre Engenharia de Software, especialistas identificaram dificuldades relacionadas a atrasos, falhas e baixa qualidade em sistemas. Esse momento marcou o início das discussões sobre qualidade de software e métricas de desenvolvimento.'
    },
    {
      ano: '1977',
      titulo: 'Modelo de Qualidade de McCall',
      descricao:
        'Jim McCall desenvolveu um dos primeiros modelos voltados à avaliação da qualidade de software, considerando fatores como confiabilidade, eficiência, manutenibilidade e usabilidade.'
    },
    {
      ano: '1979',
      titulo: 'Métricas de Halstead',
      descricao:
        'Maurice Halstead criou métricas voltadas à complexidade do código-fonte, permitindo medir esforço de desenvolvimento, volume e dificuldade do software.'
    },
    {
      ano: '1981',
      titulo: 'Complexidade Ciclomática de McCabe',
      descricao:
        'Thomas McCabe apresentou uma métrica para medir a complexidade lógica dos programas, auxiliando na identificação de códigos difíceis de manter e testar.'
    },
    {
      ano: '1987',
      titulo: 'ISO 9000',
      descricao:
        'A família ISO 9000 fortaleceu os conceitos de qualidade organizacional e padronização de processos, influenciando diretamente o desenvolvimento de software.'
    },
    {
      ano: '1991',
      titulo: 'ISO 9126',
      descricao:
        'A norma ISO 9126 estabeleceu características de qualidade de software como funcionalidade, confiabilidade, eficiência, usabilidade e portabilidade.'
    },
    {
      ano: '1995',
      titulo: 'Expansão da Engenharia de Software',
      descricao:
        'As empresas passaram a investir mais em testes, documentação e processos de desenvolvimento para aumentar a qualidade dos sistemas.'
    },
    {
      ano: '2001',
      titulo: 'Manifesto Ágil',
      descricao:
        'O Manifesto Ágil trouxe novas abordagens de desenvolvimento focadas em entregas rápidas, melhoria contínua e maior qualidade de software.'
    },
    {
      ano: '2002',
      titulo: 'CMMI',
      descricao:
        'O Capability Maturity Model Integration tornou-se referência para avaliação da maturidade e qualidade dos processos de desenvolvimento.'
    },
    {
      ano: '2005',
      titulo: 'Crescimento do Scrum',
      descricao:
        'Frameworks ágeis como Scrum passaram a ser amplamente utilizados para melhorar produtividade, organização e qualidade das entregas.'
    },
    {
      ano: '2011',
      titulo: 'ISO/IEC 25010',
      descricao:
        'A ISO/IEC 25010 substituiu a ISO 9126 e ampliou os modelos de qualidade de software, incluindo segurança, compatibilidade e confiabilidade.'
    },
    {
      ano: '2013',
      titulo: 'Popularização do DevOps',
      descricao:
        'A cultura DevOps integrou desenvolvimento e operações, fortalecendo automação, integração contínua e qualidade do software.'
    },
    {
      ano: '2015',
      titulo: 'Integração Contínua',
      descricao:
        'Ferramentas de integração contínua passaram a automatizar testes e validações, reduzindo falhas e melhorando a qualidade das aplicações.'
    },
    {
      ano: '2018',
      titulo: 'Qualidade em Cloud Computing',
      descricao:
        'O crescimento da computação em nuvem trouxe novos desafios relacionados à escalabilidade, desempenho e monitoramento de sistemas.'
    },
    {
      ano: '2020',
      titulo: 'Automação de Testes',
      descricao:
        'A automação de testes ganhou ainda mais relevância devido ao crescimento das aplicações digitais e do trabalho remoto.'
    },
    {
      ano: '2023',
      titulo: 'IA aplicada à Qualidade de Software',
      descricao:
        'Ferramentas baseadas em Inteligência Artificial passaram a auxiliar na detecção de erros, testes automatizados e análise de qualidade de código.'
    }
  ];

  const fontes = [
    'IBM Brasil. Qualidade de Software e Engenharia de Software. Disponível em: https://www.ibm.com/br-pt/',
    'Microsoft Learn Brasil. Métricas, Qualidade e Desenvolvimento de Software. Disponível em: https://learn.microsoft.com/pt-br/',
    'Oracle Brasil. Boas práticas de desenvolvimento e qualidade de software. Disponível em: https://www.oracle.com/br/',
    'DevMedia. Métricas e Qualidade de Software. Disponível em: https://www.devmedia.com.br/',
    'Alura. Qualidade de Software e Testes Automatizados. Disponível em: https://www.alura.com.br/',
    'PRESSMAN, Roger S. Engenharia de Software. McGraw-Hill.',
    'SOMMERVILLE, Ian. Engenharia de Software. Pearson Education.',
    'ISO/IEC 25010 — Systems and Software Quality Requirements and Evaluation.'
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-10 mb-12">
          <div className="border-b border-slate-300 pb-6 mb-6 text-center">
            <h2 className="text-xl font-semibold text-slate-700 uppercase tracking-wide">
              Centro Universitário Unisant'Anna
            </h2>

            <p className="text-slate-600 mt-2 text-lg">
              Curso: Análise e Desenvolvimento de Sistemas
            </p>

            <p className="text-slate-600 mt-1 text-lg font-medium">
              Guilherme Augusto Dos Santos Carreira Pereira
            </p>
          </div>

          <div className="bg-slate-800 rounded-3xl p-10 text-center mb-10 shadow-lg">
            <h1 className="text-5xl font-bold text-white mb-4">
              Métricas e Qualidade de Software
            </h1>

            <p className="text-slate-300 text-lg">
              Segurança • Eficiência • Qualidade • Engenharia de Software
            </p>
          </div>

          <p className="text-lg text-slate-700 leading-relaxed mb-4 text-justify">
            Métricas e Qualidade de Software representam um conjunto de práticas utilizadas para avaliar o desempenho, eficiência, confiabilidade e manutenção dos sistemas computacionais. As métricas permitem analisar características do software, enquanto a qualidade garante que os sistemas atendam aos requisitos dos usuários e das organizações.
          </p>

          <p className="text-lg text-slate-700 leading-relaxed text-justify">
            Na área de Análise e Desenvolvimento de Sistemas, esses conceitos possuem grande importância, pois ajudam no desenvolvimento de aplicações mais seguras, organizadas, eficientes e confiáveis. Além disso, auxiliam equipes na identificação de falhas, melhoria contínua dos sistemas e controle da qualidade durante todo o ciclo de vida do software.
          </p>
        </div>

        <div className="relative border-l-4 border-slate-400 ml-6">
          {eventos.map((evento, index) => (
            <div key={index} className="mb-10 ml-8 relative group">
              <div className="absolute -left-11 top-2 w-6 h-6 bg-slate-700 rounded-full border-4 border-white shadow-md"></div>

              <div className="bg-white rounded-2xl shadow-lg p-7 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl cursor-pointer">
                <span className="text-sm font-semibold text-slate-500 tracking-wide uppercase">
                  {evento.ano}
                </span>

                <h2 className="text-2xl font-bold text-slate-800 mt-2 mb-4">
                  {evento.titulo}
                </h2>

                <p className="text-slate-600 leading-relaxed text-justify">
                  {evento.descricao}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-10 mt-14">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 uppercase tracking-wide">
            Referências Bibliográficas
          </h2>

          <ul className="space-y-3 text-slate-700 leading-relaxed list-disc pl-6">
            {fontes.map((fonte, index) => (
              <li key={index}>{fonte}</li>
            ))}
          </ul>

          <p className="text-slate-500 text-sm mt-8 italic">
            Trabalho acadêmico desenvolvido para fins educacionais na área de Métricas e Qualidade de Software.
          </p>
        </div>
      </div>
    </div>
  );
}
