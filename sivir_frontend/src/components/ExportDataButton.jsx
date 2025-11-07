// ====================================================================
// SISTEMA DE EXPORT PARA JSON - SIVIR
// ====================================================================
// Como usar: Adicione este botão na sidebar ou execute via console
// ====================================================================

import { Download } from 'lucide-react';
import { useInstitutions } from './institutions/InstitutionsProvider';
import { useLinks } from './links/LinksProvider';

export default function ExportDataButton() {
  const { institutions } = useInstitutions();
  const { links } = useLinks();

  const handleExportInstitutions = () => {
    const dataStr = JSON.stringify(institutions, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'institutions.json';
    link.click();
    URL.revokeObjectURL(url);
    
    console.log('✅ institutions.json exportado!');
    console.log('📍 Salve este arquivo em: public/data/institutions.json');
  };

  const handleExportLinks = () => {
    const dataStr = JSON.stringify(links, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'links.json';
    link.click();
    URL.revokeObjectURL(url);
    
    console.log('✅ links.json exportado!');
    console.log('🔗 Salve este arquivo em: public/data/links.json');
  };

  const handleExportAll = () => {
    handleExportInstitutions();
    setTimeout(handleExportLinks, 500);
    
    alert('✅ Arquivos exportados!\n\n📁 Salve em public/data/:\n- institutions.json\n- links.json');
  };

  return (
    <div className="space-y-2">
      <button
        onClick={handleExportAll}
        className="w-full flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm hover:border-zinc-500 hover:bg-zinc-800 transition"
      >
        <Download className="w-4 h-4" />
        Exportar Dados
      </button>
      
      <div className="text-[10px] text-zinc-500 text-center">
        Salve os arquivos em public/data/
      </div>
    </div>
  );
}

// ====================================================================
// FUNÇÕES PARA USAR NO CONSOLE
// ====================================================================

// Função para exportar dados diretamente pelo console
window.sivirExport = {
  // Exporta institutions.json
  institutions: () => {
    const data = JSON.parse(localStorage.getItem('sivir.institutions.v1') || '[]');
    const dataStr = JSON.stringify(data, null, 2);
    console.log('📄 institutions.json:');
    console.log(dataStr);
    console.log('\n📋 Copie o conteúdo acima e cole em public/data/institutions.json');
    return data;
  },
  
  // Exporta links.json
  links: () => {
    const data = JSON.parse(localStorage.getItem('sivir.links.v1') || '[]');
    const dataStr = JSON.stringify(data, null, 2);
    console.log('📄 links.json:');
    console.log(dataStr);
    console.log('\n📋 Copie o conteúdo acima e cole em public/data/links.json');
    return data;
  },
  
  // Exporta ambos
  all: () => {
    console.log('════════════════════════════════════════');
    console.log('📦 EXPORTANDO TODOS OS DADOS');
    console.log('════════════════════════════════════════\n');
    
    const institutions = window.sivirExport.institutions();
    console.log('\n────────────────────────────────────────\n');
    const links = window.sivirExport.links();
    
    console.log('\n════════════════════════════════════════');
    console.log('✅ EXPORT COMPLETO');
    console.log('════════════════════════════════════════');
    console.log('📁 Próximos passos:');
    console.log('1. Copie o JSON de institutions.json acima');
    console.log('2. Cole em public/data/institutions.json');
    console.log('3. Copie o JSON de links.json acima');
    console.log('4. Cole em public/data/links.json');
    console.log('5. Commit e push para o repositório');
    
    return { institutions, links };
  },
  
  // Download automático
  download: () => {
    const institutions = JSON.parse(localStorage.getItem('sivir.institutions.v1') || '[]');
    const links = JSON.parse(localStorage.getItem('sivir.links.v1') || '[]');
    
    // Download institutions.json
    const instStr = JSON.stringify(institutions, null, 2);
    const instBlob = new Blob([instStr], { type: 'application/json' });
    const instUrl = URL.createObjectURL(instBlob);
    const instLink = document.createElement('a');
    instLink.href = instUrl;
    instLink.download = 'institutions.json';
    instLink.click();
    URL.revokeObjectURL(instUrl);
    
    // Download links.json
    setTimeout(() => {
      const linksStr = JSON.stringify(links, null, 2);
      const linksBlob = new Blob([linksStr], { type: 'application/json' });
      const linksUrl = URL.createObjectURL(linksBlob);
      const linksLink = document.createElement('a');
      linksLink.href = linksUrl;
      linksLink.download = 'links.json';
      linksLink.click();
      URL.revokeObjectURL(linksUrl);
    }, 500);
    
    console.log('✅ Arquivos baixados!');
    console.log('📁 Mova para public/data/');
  }
};

console.log('📦 Sistema de Export carregado!');
console.log('💡 Comandos disponíveis:');
console.log('  - sivirExport.institutions() → Mostra JSON no console');
console.log('  - sivirExport.links() → Mostra JSON no console');
console.log('  - sivirExport.all() → Mostra ambos');
console.log('  - sivirExport.download() → Baixa arquivos automaticamente');