import Image from "next/image";
import {assets} from '../app/assets/assets'

export default function Highlights() {
  return (
    <section className="py-8  to-purple-50 rounded-2xl shadow-md">
      <h2 className="text-4xl font-bold text-center mb-4">Principais temas do Blog</h2>

      <div className="grid md:grid-cols-3 gap-10 text-center">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <Image
            src={assets.dev}
            alt="Desenvolvimento"
            width={80}
            height={80}
            className="mx-auto mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">Desenvolvimento</h3>
          <p className="text-gray-600">
            Dicas de programação, projetos e aprendizados no mundo dev.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <Image
            src={assets.leitura}
            alt="Leitura"
            width={80}
            height={80}
            className="mx-auto mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">Leitura</h3>
          <p className="text-gray-600">
            Recomendações, resenhas e reflexões sobre livros que marcaram.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <Image
            src={assets.academia}
            alt="Academia"
            width={80}
            height={80}
            className="mx-auto mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">Academia</h3>
          <p className="text-gray-600">
            Como os treinos e a disciplina impactam na rotina de estudos e vida.
          </p>
        </div>
      </div>
    </section>
  );
}
