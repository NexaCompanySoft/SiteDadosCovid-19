google.charts.load('current', {'packages':['corechart']});
      google.charts.setOnLoadCallback(desenhoPizza);

      function desenhoPizza() {

        let data = google.visualization.arrayToDataTable([
          ['Confirmados', 'Mortos'],
          ['Confirmados',     99],
          ['Mortos',      1],
        ]);

        let options = {
          is3D: true,
          legend: 'bottom',
        };

        let chart = new google.visualization.PieChart(document.getElementById('pizza'));

        chart.draw(data, options);
      }

      