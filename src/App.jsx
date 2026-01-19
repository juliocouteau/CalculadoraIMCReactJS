import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [altura, setAltura] = useState(0);
  const [peso, setPeso] = useState(0);
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');

  const calcularIMC = () => {
    const alturaMetros = altura / 100;
    if (alturaMetros > 0 && peso > 0) {
      const valorImc = (peso / (alturaMetros * alturaMetros)).toFixed(2);
      setImc(valorImc);
      
      if (valorImc < 18.5) setClassificacao('Abaixo do peso');
      else if (valorImc < 24.9) setClassificacao('Peso normal');
      else if (valorImc < 29.9) setClassificacao('Sobrepeso');
      else if (valorImc < 34.9) setClassificacao('Obesidade Grau I');
      else if (valorImc < 39.9) setClassificacao('Obesidade Grau II');
      else setClassificacao('Obesidade Grau III');
    } else {
      setImc(null);
      setClassificacao('');
    }
  };

  useEffect(() => {
    calcularIMC();
  }, [peso, altura]);

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>
      <form>
        <div className="input-group">
          <label>Altura (cm):</label>
          <input 
            type="number" 
            placeholder="Ex: 175" 
            onChange={(e) => setAltura(Number(e.target.value))} 
          />
        </div>
        <div className="input-group">
          <label>Peso (kg):</label>
          <input 
            type="number" 
            placeholder="Ex: 75" 
            onChange={(e) => setPeso(Number(e.target.value))} 
          />
        </div>
      </form>

      {imc > 0 && (
        <div className="resultado">
          <h3>Seu IMC é: {imc}</h3>
          <p>Classificação: <strong>{classificacao}</strong></p>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>IMC</th>
            <th>Classificação</th>
          </tr>
        </thead>
        <tbody>
          <tr className={classificacao === 'Abaixo do peso' ? 'highlight' : ''}>
            <td>Menor que 18,5</td>
            <td>Abaixo do peso</td>
          </tr>
          <tr className={classificacao === 'Peso normal' ? 'highlight' : ''}>
            <td>18,5 - 24,9</td>
            <td>Peso normal</td>
          </tr>
          <tr className={classificacao === 'Sobrepeso' ? 'highlight' : ''}>
            <td>25,0 - 29,9</td>
            <td>Sobrepeso</td>
          </tr>
          <tr className={classificacao === 'Obesidade Grau I' ? 'highlight' : ''}>
            <td>30,0 - 34,9</td>
            <td>Obesidade Grau I</td>
          </tr>
       
          <tr className={classificacao === 'Obesidade Grau II' ? 'highlight' : ''}>
            <td>35,0 - 39,9</td>
            <td>Obesidade Grau II</td>
          </tr>
          <tr className={classificacao === 'Obesidade Grau III' ? 'highlight' : ''}>
            <td>Maior que 40,0</td>
            <td>Obesidade Grau III</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default App