import { Link } from 'react-router';
const SaibaMais = () => {
    return ( 
        <div className="flex flex-col items-center justify-center text-center py-10">
            <p className="text-4xl font-bold text-gray-800 mb-8">Página em construção. Em breve estará pronta!</p>
            <Link
                to="/"
                className="bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:bg-cyan-600 transition-colors duration-300 "
            >
                Voltar para a Página Inicial
            </Link>
        </div>
     );
}
 
export default SaibaMais;