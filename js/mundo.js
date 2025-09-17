google.charts.load('current', { packages: ['geochart'] });
    google.charts.setOnLoadCallback(desenharMapa);


async function desenharMapa() {
    let data = google.visualization.arrayToDataTable(await obterDadosMapa());
    let options = 
    {
      colorAxis: {colors: ['green','yellow',  'red', '#131313']},
      backgroundColor: '#a5bfe9',
    };

  

    let chart = new google.visualization.GeoChart(document.getElementById('mapaMundo'));
    chart.draw(data, options);
}

async function obterDadosMapa() {
    let dados = [];

    await fetch('https://covid19-brazil-api.now.sh/api/report/v1/countries')
        .then(response => response.json())
        .then(dadosTmp => dados = prepararDados(dadosTmp['data']))
        .catch(e => {
            console.error('Erro ao obter dados da API:', e.message);
            alert("Erro ao obter dados: " + e.message);
        });
       
    return dados;
}

async function prepararDados(tempDadosMapa) {
    console.table(tempDadosMapa);
    let resultado = [['country', 'Confirmed']];

    if (!tempDadosMapa || tempDadosMapa.length === 0) {
        resultado.push(['', 0]);
    } else {
        for (let i = 0; i < tempDadosMapa.length; i++) {
            let country = tempDadosMapa[i].country;
            let confirmed = tempDadosMapa[i].confirmed;

            resultado.push([country, confirmed]);
        }
    }

    return resultado;
}


/* ['País', 'Casos de Covid Confirmados'],

        ['Afghanistan', Math.random()*38928346],
        ['Albania', Math.random()*2402113],
        ['Algeria', Math.random()*43851044],
        ['Andorra', Math.random()*79034],
        ['Angola', Math.random()*36996710],
        ['Antigua and Barbuda', Math.random()*93219],
        ['Argentina', Math.random()*45195774],
        ['Armenia', Math.random()*2963243],
        ['Australia', Math.random()*25499884],
        ['Austria', Math.random()*9006398],
        ['Azerbaijan', Math.random()*10139177],

        ['Bahamas', Math.random()*393244],
        ['Bahrain', Math.random()*1701575],
        ['Bangladesh', Math.random()*171466990],
        ['Barbados', Math.random()*287375],
        ['Belarus', Math.random()*9449323],
        ['Belgium', Math.random()*11589623],
        ['Belize', Math.random()*397628],
        ['Benin', Math.random()*12123000],
        ['Bhutan', Math.random()*771608],
        ['Bolivia', Math.random()*11673021],
        ['Bosnia and Herzegovina', Math.random()*4377033],
        ['Botswana', Math.random()*2351627],
        ['Brazil', Math.random()*214244000],
        ['Brunei', Math.random()*437479],
        ['Bulgaria', Math.random()*6948445],
        ['Burkina Faso', Math.random()*15772000],
        ['Burundi', Math.random()*11890784],

        ['Cabo Verde', Math.random()*555987],
        ['Cambodia', Math.random()*16718965],
        ['Cameroon', Math.random()*26545864],
        ['Canada', Math.random()*37742154],
        ['Central African Republic', Math.random()*5457000],
        ['Chad', Math.random()*16425864],
        ['Chile', Math.random()*19116201],
        ['China', Math.random()*1407934000],
        ['Colombia', Math.random()*50882891],
        ['Comoros', Math.random()*869601],
        ['Congo (Congo-Brazzaville)', Math.random()*5518087],
        ['Costa Rica', Math.random()*5094118],
        ['Croatia', Math.random()*4105267],
        ['Cuba', Math.random()*11326616],
        ['Cyprus', Math.random()*900432],
        ['Czechia', Math.random()*10708981],

        ['Democratic Republic of the Congo', Math.random()*109322000],
        ['Denmark', Math.random()*5792202],
        ['Djibouti', Math.random()*1066000],
        ['Dominica', Math.random()*72412],
        ['Dominican Republic', Math.random()*10000000],

        ['Ecuador', Math.random()*17643054],
        ['Egypt', Math.random()*102334404],
        ['El Salvador', Math.random()*6600000],
        ['Equatorial Guinea', Math.random()*798807],
        ['Eritrea', Math.random()*3470390],
        ['Estonia', Math.random()*1326335],
        ['Eswatini', Math.random()*1343098],
        ['Ethiopia', Math.random()*125092825],

        ['Fiji', Math.random()*896445],
        ['Finland', Math.random()*5540720],
        ['France', Math.random()*165273511],

        ['Gabon', Math.random()*2225734],
        ['Gambia', Math.random()*2416668],
        ['Georgia', Math.random()*3989167],
        ['Germany', Math.random()*83783942],
        ['Ghana', Math.random()*31072940],
        ['Greece', Math.random()*10768477],
        ['Grenada', Math.random()*231775],
        ['Guatemala', Math.random()*18406359],
        ['Guinea', Math.random()*14873051],
        ['Guinea-Bissau', Math.random()*2201000],
        ['Guyana', Math.random()*786552],

        ['Haiti', Math.random()*11777000],
        ['Holy See', Math.random()*1000],
        ['Honduras', Math.random()*10825703],
        ['Hungary', Math.random()*9562000],

        ['Iceland', Math.random()*404610],
        ['India', Math.random()*1417492000],
        ['Indonesia', Math.random()*285783000],
        ['Iran', Math.random()*91570000],
        ['Iraq', Math.random()*45400000],
        ['Ireland', Math.random()*5343805],
        ['Israel', Math.random()*10000000],
        ['Italy', Math.random()*58989749],
        
        ['Jamaica', Math.random()*2827696],
        ['Japan', Math.random()*125000000],
        ['Jordan', Math.random()*11500000],

        ['Kazakhstan', Math.random()*20462000],
        ['Kenya', Math.random()*53300000],
        ['Kiribati', Math.random()*134518],
        ['Kuwait', Math.random()*4974000],
        ['Kyrgyzstan', Math.random()*7300000],

        ['Laos', Math.random()*7770000],
        ['Latvia', Math.random()*1862000],
        ['Lebanon', Math.random()*5806000],
        ['Lesotho', Math.random()*2337000],
        ['Liberia', Math.random()*5613000],
        ['Libya', Math.random()*7381000],
        ['Liechtenstein', Math.random()*40197],
        ['Lithuania', Math.random()*2888000],
        ['Luxembourg', Math.random()*677717],

        ['Madagascar', Math.random()*31960000],
        ['Malawi', Math.random()*21660000],
        ['Malaysia', Math.random()*35560000],
        ['Maldives', Math.random()*527799],
        ['Mali', Math.random()*24480000],
        ['Malta', Math.random()*574346],
        ['Marshall Islands', Math.random()*37548],
        ['Mauritania', Math.random()*5169000],
        ['Mauritius', Math.random()*1260000],
        ['Mexico', Math.random()*130900000],
        ['Micronesia', Math.random()*113160],
        ['Moldova', Math.random()*2389000],
        ['Monaco', Math.random()*38631],
        ['Mongolia', Math.random()*3525000],
        ['Montenegro', Math.random()*623831],
        ['Morocco', Math.random()*38080000],
        ['Mozambique', Math.random()*34630000],
        ['Myanmar', Math.random()*54500000],

        ['Namibia', Math.random()*3030000],
        ['Nauru', Math.random()*11947],
        ['Nepal', Math.random()*29650000],
        ['Netherlands', Math.random()*17990000],
        ['New Zealand', Math.random()*5338000],
        ['Nicaragua', Math.random()*6916000],
        ['Niger', Math.random()*27030000],
        ['Nigeria', Math.random()*236213000],
        ['North Korea', Math.random()*26500000],
        ['North Macedonia', Math.random()*1792000],
        ['Norway', Math.random()*5572000],

        ['Oman', Math.random()*5282000],

        ['Pakistan', Math.random()*251300000],
        ['Palau', Math.random()*17695],
        ['Palestine', Math.random()*5289000],
        ['Panama', Math.random()*4516000],
        ['Papua New Guinea', Math.random()*10700000],
        ['Paraguay', Math.random()*6929000],
        ['Peru', Math.random()*34220000],
        ['Philippines', Math.random()*115820000],
        ['Poland', Math.random()*36550000],
        ['Portugal', Math.random()*10700000],

        ['Qatar', Math.random()*256204000],

        ['Romania', Math.random()*19070000],
        ['Russia', Math.random()*143500000],
        ['Rwanda', Math.random()*14260000],

        ['Saint Kitts and Nevis', Math.random()*46843],
        ['Saint Lucia', Math.random()*179744],
        ['Saint Vincent and the Grenadines', Math.random()*100616],
        ['Samoa', Math.random()*218019],
        ['San Marino', Math.random()*33977],
        ['Sao Tome and Principe', Math.random()*235536],
        ['Saudi Arabia', Math.random()*35300000],
        ['Senegal', Math.random()*18500000],
        ['Serbia', Math.random()*6587000],
        ['Seychelles', Math.random()*121354],
        ['Sierra Leone', Math.random()*8642000],
        ['Singapore', Math.random()*6037000],
        ['Slovakia', Math.random()*5422000],
        ['Slovenia', Math.random()*2126000],
        ['Solomon Islands', Math.random()*819198],
        ['Somalia', Math.random()*19010000],
        ['South Africa', Math.random()*64010000],
        ['South Korea', Math.random()*51750000],
        ['South Sudan', Math.random()*11940000],
        ['Spain', Math.random()*48810000],
        ['Sri Lanka', Math.random()*21920000],
        ['Sudan', Math.random()*50450000],
        ['Suriname', Math.random()*634431],
        ['Sweden', Math.random()*10570000],
        ['Switzerland', Math.random()*9034000],
        ['Syria', Math.random()*24670000],

        ['Tajikistan', Math.random()*10590000],
        ['Tanzania', Math.random()*68560000],
        ['Thailand', Math.random()*71670000],
        ['Timor-Leste', Math.random()*1401000],
        ['Togo', Math.random()*9515000],
        ['Tonga', Math.random()*104175],
        ['Trinidad and Tobago', Math.random()*1368000],
        ['Tunisia', Math.random()*12280000],
        ['Turkey', Math.random()*7494000],
        ['Turkmenistan', Math.random()*85520000],
        ['Tuvalu', Math.random()*9646],

        ['Uganda', Math.random()*50020000],
        ['Ukraine', Math.random()*37860000],
        ['United Arab Emirates', Math.random()*10880000],
        ['United Kingdom', Math.random()*69230000],
        ['United States', Math.random()*342181000],
        ['Uruguay', Math.random()*3387000],
        ['Uzbekistan', Math.random()*36360000],

        ['Vanuatu', Math.random()*327777],
        ['Venezuela', Math.random()*28410000],
        ['Vietnam', Math.random()*101000000],

        ['Yemen', Math.random()*40580000],

        ['Zambia', Math.random()*21310000],
        ['Zimbabwe', Math.random()*17000000]
       */