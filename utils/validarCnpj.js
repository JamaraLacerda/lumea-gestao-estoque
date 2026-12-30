function validarCnpj(cnpj) {
    if (typeof cnpj !== 'string') {
        return false;
    }

    if (!/^(\d{14}|\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2})$/.test(cnpj.trim())) {
        return false;
    }

    cnpj = cnpj.replace(/\D/g, '');

    if (cnpj.length !== 14) {
        return false;
    }

    if (/^(\d)\1{13}$/.test(cnpj)) {
        return false;
    }

    function calcularDigito(base, pesos) {
        let soma = 0;

        for (let i = 0; i < pesos.length; i++) {
            soma += Number(base[i]) * pesos[i];
        }

        const resto = soma % 11;

        return resto < 2 ? 0 : 11 - resto;
    }

    const primeiroDigito = calcularDigito(
        cnpj,
        [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    );

    const segundoDigito = calcularDigito(
        cnpj,
        [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    );

    return (
        primeiroDigito === Number(cnpj[12]) &&
        segundoDigito === Number(cnpj[13])
    );
}

module.exports = validarCnpj;