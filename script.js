document.addEventListener('DOMContentLoaded', () => {

    // 1. Tooltips para el Plano Interactivo
    const hotspots = document.querySelectorAll('.map-hotspot');
    const tooltip = document.getElementById('tooltip');
    const mapContainer = document.getElementById('map-container');

    if (hotspots.length > 0 && tooltip && mapContainer) {
        hotspots.forEach(spot => {
            spot.addEventListener('mouseenter', (e) => {
                const text = spot.getAttribute('data-tooltip');
                tooltip.textContent = text;
                tooltip.style.opacity = '1';

                // Posicionar tooltip sobre el hotspot
                const spotRect = spot.getBoundingClientRect();
                const containerRect = mapContainer.getBoundingClientRect();

                const top = spotRect.top - containerRect.top;
                const left = (spotRect.left - containerRect.left) + (spotRect.width / 2);

                tooltip.style.top = `${top}px`;
                tooltip.style.left = `${left}px`;
            });

            spot.addEventListener('mouseleave', () => {
                tooltip.style.opacity = '0';
            });
        });
    }

    // 2. Gráfico del Plan Participativo (Chart.js)
    const ctx = document.getElementById('revenueChart');
    if (ctx) {
        // TODO: Actualiza estos datos posteriormente con opiniones o métricas de encuestas.
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Fase 1: Consulta', 'Fase 2: Diseño', 'Fase 3: Aprobación', 'Fase 4: Ejecución'],
                datasets: [
                    {
                        label: 'Interacción de Vecinos (Usuarios)',
                        data: [1200, 2500, 3100, 4500], // Simulando participación en diferentes fases
                        backgroundColor: '#228B22', // Verde
                        borderRadius: 6
                    },
                    {
                        label: 'Apoyo Institucional (Entidades)',
                        data: [5, 12, 18, 25], // Simulando número de AMPAs, asociaciones, etc.
                        backgroundColor: '#00BFFF', // Azul Neón
                        borderRadius: 6
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            font: { family: "'Inter', sans-serif" }
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    x: {
                        stacked: false,
                    },
                    y: {
                        stacked: false,
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // 3. Smooth Scrolling & Active State
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Reveal Animation on Scroll (Intersection Observer)
    const fadeElements = document.querySelectorAll('.feature-card, .section-title, .gallery-item');

    // Set initial state
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    fadeElements.forEach(el => {
        observer.observe(el);
    });

});
