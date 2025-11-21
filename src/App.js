import React, { useEffect, useRef, useState } from 'react';
import './App.css';

/**
 * Componente principal del Dashboard
 * Gestiona la carga de datos, visualización de gráficos y tabla de datos
 */
function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  /**
   * Carga datos desde data.json
   */
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/data.json');
        if (!response.ok) throw new Error('Error al cargar los datos');
        const jsonData = await response.json();
        setData(jsonData);
        setError(null);
      } catch (err) {
        console.error('Error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  /**
   * Inicializa y actualiza el gráfico cuando cambian los datos
   */
  useEffect(() => {
    if (!data || !data.length || !chartRef.current) return;

    try {
      const labels = data.map((item) => item.date);
      const values = data.map((item) => item.value);

      const ctx = chartRef.current.getContext('2d');
      
      // Destruir gráfico anterior si existe
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      // Crear nuevo gráfico con Chart.js
      chartInstance.current = new window.Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: 'Tendencia de Valores',
              data: values,
              borderColor: '#3b82f6',
              backgroundColor: 'rgba(59, 130, 246, 0.08)',
              borderWidth: 2.5,
              fill: true,
              tension: 0.4,
              pointRadius: 4,
              pointBackgroundColor: '#3b82f6',
              pointBorderColor: '#ffffff',
              pointBorderWidth: 2,
              pointHoverRadius: 6,
              pointHoverBackgroundColor: '#2563eb',
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              labels: {
                color: '#64748b',
                font: { size: 12, weight: 600 },
                usePointStyle: true,
                padding: 20,
              },
            },
            tooltip: {
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              padding: 12,
              titleColor: '#ffffff',
              bodyColor: '#ffffff',
              borderColor: '#3b82f6',
              borderWidth: 1,
              displayColors: true,
              cornerRadius: 6,
              titleFont: { size: 13, weight: 600 },
              bodyFont: { size: 12 },
            },
          },
          scales: {
            x: {
              grid: { display: false },
              ticks: { color: '#64748b', font: { size: 11 } },
            },
            y: {
              grid: { color: 'rgba(226, 232, 240, 0.5)' },
              ticks: { color: '#64748b', font: { size: 11 } },
            },
          },
        },
      });
    } catch (err) {
      console.error('Error al crear el gráfico:', err);
    }

    // Cleanup
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data]);

  // Calcular estadísticas
  const stats = {
    total: data.length,
    average: data.length ? (data.reduce((sum, item) => sum + item.value, 0) / data.length).toFixed(2) : '0',
    maximum: data.length ? Math.max(...data.map((item) => item.value)) : '0',
    minimum: data.length ? Math.min(...data.map((item) => item.value)) : '0',
  };

  // Estados de carga y error
  if (loading) {
    return (
      <div className="App-dashboard">
        <header className="dash-header">
          <h1>Dashboard Pro</h1>
          <p className="subtitle">Cargando datos...</p>
        </header>
        <div className="container" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: '#64748b' }}>⏳ Cargando información...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="App-dashboard">
        <header className="dash-header">
          <h1>Dashboard Pro</h1>
          <p className="subtitle">Error en la carga</p>
        </header>
        <div className="container" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: '#ef4444', fontSize: '1rem' }}>⚠️ {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App-dashboard">
      {/* Header */}
      <header className="dash-header">
        <h1>📊 Dashboard Pro</h1>
        <p className="subtitle">Análisis de datos en tiempo real • {new Date().toLocaleDateString('es-ES')}</p>
      </header>

      {/* Contenido principal */}
      <div className="container">
        {/* Tarjetas de Estadísticas */}
        <section className="cards">
          <div className="card">
            <div className="card-title">📈 Total de Registros</div>
            <div className="card-value">{stats.total}</div>
          </div>
          <div className="card">
            <div className="card-title">📊 Valor Promedio</div>
            <div className="card-value">{stats.average}</div>
          </div>
          <div className="card">
            <div className="card-title">⬆️ Valor Máximo</div>
            <div className="card-value">{stats.maximum}</div>
          </div>
          <div className="card">
            <div className="card-title">⬇️ Valor Mínimo</div>
            <div className="card-value">{stats.minimum}</div>
          </div>
        </section>

        {/* Gráfico */}
        <section className="chart-panel">
          <h2>📈 Tendencia de Datos</h2>
          <div className="chart-container">
            <canvas ref={chartRef} id="chartCanvas"></canvas>
          </div>
        </section>

        {/* Tabla de Datos */}
        <section className="table-panel">
          <h2>📋 Detalle de Registros</h2>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Fecha</th>
                <th>Categoría</th>
                <th>Valor</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={index}>
                  <td>{String(index + 1).padStart(3, '0')}</td>
                  <td>{item.date}</td>
                  <td>{item.category || 'N/A'}</td>
                  <td><strong>{item.value}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

export default App;
