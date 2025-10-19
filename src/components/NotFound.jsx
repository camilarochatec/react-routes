import { Link } from 'react-router';
import travoltaConfusoGif from '../assets/travolta-confuso.gif';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center text-center py-10">
            <img
                src={travoltaConfusoGif} // GIF
                alt="Meme do John Travolta confuso"
                className="max-w-sm w-full mb-8"
            />
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
                Oops! Página não encontrada.
            </h1>
            <p className="text-lg text-gray-600 mb-8">
                Parece que você se perdeu... igual ao John Travolta.
            </p>
            <Link
                to="/"
                className="bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:bg-cyan-600 transition-colors duration-300"
            >
                Voltar para a Página Inicial
            </Link>
        </div>
    );
}

export default NotFound;