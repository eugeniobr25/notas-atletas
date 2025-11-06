function processarNotasAtletas(atletas) {

    for (let i = 0; i < atletas.length; i++) {
        const atleta = atletas[i];
        const nome = atleta.nome;

        const notasOriginais = [...atleta.notas];

        const notasOrdenadas = atleta.notas.sort((a, b) => a - b);

        const notasValidas = notasOrdenadas.slice(1, 4);

        const soma = notasValidas.reduce((acumulador, nota) => acumulador + nota, 0);

        const media = soma / notasValidas.length;

        const notasString = notasOriginais.join(',');

        const mediaFormatada = media.toFixed(6).replace('.', ',');

        console.log(`Atleta: ${nome}`);
        console.log(`Notas Obtidas: ${notasString}`);
        console.log(`Média Válida: ${mediaFormatada}`);
        console.log('');
    }
}

let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }];

processarNotasAtletas(atletas);
