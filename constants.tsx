
import { Category, Product } from './types';

export const PHONE_NUMBER = "921123126";
export const WHATSAPP_LINK = `https://wa.me/51${PHONE_NUMBER}`;
export const LOCATION_ADDRESS = "Av. 555, Cusco – Perú";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    category: Category.GENERICO,
    price: 0.50,
    presentation: 'Blister x 10 tabletas',
    description: 'Analgésico y antipirético eficaz para el tratamiento del dolor leve a moderado y fiebre.',
    warnings: 'No exceder la dosis recomendada. Consulte a su médico.',
    image: 'https://picsum.photos/seed/paracetamol/400/400'
  },
  {
    id: '2',
    name: 'Nolotil 575mg',
    category: Category.LABORATORIO,
    price: 1.20,
    presentation: 'Cápsula individual',
    description: 'Potente analgésico utilizado para dolores agudos post-operatorios o traumáticos.',
    warnings: 'Requiere receta médica para validación física. Consulte a su médico.',
    image: 'https://picsum.photos/seed/nolotil/400/400'
  },
  {
    id: '3',
    name: 'Adiro 100mg',
    category: Category.LABORATORIO,
    price: 15.00,
    presentation: 'Caja x 30 comprimidos',
    description: 'Antiagregante plaquetario indicado para prevenir la formación de trombos.',
    warnings: 'Uso bajo supervisión médica. Consulte a su médico.',
    image: 'https://picsum.photos/seed/adiro/400/400'
  },
  {
    id: '4',
    name: 'Enantyum 25mg',
    category: Category.LABORATORIO,
    price: 2.50,
    presentation: 'Sobre granulado',
    description: 'Antiinflamatorio no esteroideo (AINE) indicado para el tratamiento sintomático del dolor.',
    warnings: 'Consulte a su médico antes de usar.',
    image: 'https://picsum.photos/seed/enantyum/400/400'
  },
  {
    id: '5',
    name: 'Eutirox 100mcg',
    category: Category.LABORATORIO,
    price: 45.00,
    presentation: 'Caja x 50 tabletas',
    description: 'Hormona tiroidea sintética para el tratamiento del hipotiroidismo.',
    warnings: 'Consulte a su médico. Requiere receta médica.',
    image: 'https://picsum.photos/seed/eutirox/400/400'
  },
  {
    id: '6',
    name: 'Ventolin Inhalador',
    category: Category.LABORATORIO,
    price: 35.00,
    presentation: 'Frasco 200 dosis',
    description: 'Broncodilatador de acción rápida para el alivio del asma y EPOC.',
    warnings: 'Uso estrictamente bajo indicación médica.',
    image: 'https://picsum.photos/seed/ventolin/400/400'
  },
  {
    id: '7',
    name: 'Sintrom 4mg',
    category: Category.LABORATORIO,
    price: 0.80,
    presentation: 'Tableta individual',
    description: 'Anticoagulante oral para el tratamiento y prevención de afecciones tromboembólicas.',
    warnings: 'Requiere control médico estricto. Consulte a su médico.',
    image: 'https://picsum.photos/seed/sintrom/400/400'
  },
  {
    id: '8',
    name: 'Orfidal 1mg',
    category: Category.LABORATORIO,
    price: 1.50,
    presentation: 'Comprimido',
    description: 'Ansiolítico indicado para estados de ansiedad y trastornos del sueño.',
    warnings: 'Medicamento controlado. Solo con receta médica física validada.',
    image: 'https://picsum.photos/seed/orfidal/400/400'
  }
];
