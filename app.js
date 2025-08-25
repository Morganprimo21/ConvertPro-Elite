// ConvertPro Elite - Aplicación JavaScript Profesional
// Plataforma Avanzada de Conversión de Unidades con Inteligencia Artificial

class ConvertProApp {
    constructor() {
        this.conversions = {
            length: {
                metros: 1,
                kilometros: 0.001,
                centimetros: 100,
                milimetros: 1000,
                pulgadas: 39.3701,
                pies: 3.28084,
                yardas: 1.09361,
                millas: 0.000621371,
                millas_nauticas: 0.000539957
            },
            weight: {
                kilogramos: 1,
                gramos: 1000,
                libras: 2.20462,
                onzas: 35.274,
                toneladas: 0.001,
                stones: 0.157473
            },
            volume: {
                litros: 1,
                mililitros: 1000,
                galones_us: 0.264172,
                galones_uk: 0.219969,
                cuartos: 1.05669,
                pintas: 2.11338,
                tazas: 4.22675,
                onzas_liquidas: 33.814
            },
            temperature: {
                celsius: {
                    celsius: x => x,
                    fahrenheit: x => x * 9/5 + 32,
                    kelvin: x => x + 273.15
                },
                fahrenheit: {
                    celsius: x => (x - 32) * 5/9,
                    fahrenheit: x => x,
                    kelvin: x => (x - 32) * 5/9 + 273.15
                },
                kelvin: {
                    celsius: x => x - 273.15,
                    fahrenheit: x => (x - 273.15) * 9/5 + 32,
                    kelvin: x => x
                }
            },
            area: {
                metros_cuadrados: 1,
                centimetros_cuadrados: 10000,
                kilometros_cuadrados: 0.000001,
                hectareas: 0.0001,
                acres: 0.000247105,
                pies_cuadrados: 10.7639,
                pulgadas_cuadradas: 1550
            },
            speed: {
                metros_por_segundo: 1,
                kilometros_por_hora: 3.6,
                millas_por_hora: 2.23694,
                nudos: 1.94384,
                pies_por_segundo: 3.28084
            }
        };

        this.unitLabels = {
            length: {
                metros: 'metros',
                kilometros: 'kilómetros',
                centimetros: 'centímetros',
                milimetros: 'milímetros',
                pulgadas: 'pulgadas',
                pies: 'pies',
                yardas: 'yardas',
                millas: 'millas',
                millas_nauticas: 'millas náuticas'
            },
            weight: {
                kilogramos: 'kilogramos',
                gramos: 'gramos',
                libras: 'libras',
                onzas: 'onzas',
                toneladas: 'toneladas',
                stones: 'stones'
            },
            volume: {
                litros: 'litros',
                mililitros: 'mililitros',
                galones_us: 'galones (US)',
                galones_uk: 'galones (UK)',
                cuartos: 'cuartos',
                pintas: 'pintas',
                tazas: 'tazas',
                onzas_liquidas: 'onzas líquidas'
            },
            temperature: {
                celsius: 'Celsius (°C)',
                fahrenheit: 'Fahrenheit (°F)',
                kelvin: 'Kelvin (K)'
            },
            area: {
                metros_cuadrados: 'metros cuadrados',
                centimetros_cuadrados: 'centímetros cuadrados',
                kilometros_cuadrados: 'kilómetros cuadrados',
                hectareas: 'hectáreas',
                acres: 'acres',
                pies_cuadrados: 'pies cuadrados',
                pulgadas_cuadradas: 'pulgadas cuadradas'
            },
            speed: {
                metros_por_segundo: 'metros/segundo',
                kilometros_por_hora: 'km/h',
                millas_por_hora: 'mph',
                nudos: 'nudos',
                pies_por_segundo: 'pies/segundo'
            }
        };

        this.nlpPatterns = [
            {
                pattern: /(\d+(?:\.\d+)?)\s*(metros?|m)\s*(?:a|en)\s*(pies?|ft)/i,
                category: 'length',
                from: 'metros',
                to: 'pies'
            },
            {
                pattern: /(\d+(?:\.\d+)?)\s*(kil[oó]metros?|km)\s*(?:a|en)\s*(millas?)/i,
                category: 'length',
                from: 'kilometros',
                to: 'millas'
            },
            {
                pattern: /(\d+(?:\.\d+)?)\s*(millas?)\s*(?:a|en)\s*(kil[oó]metros?|km)/i,
                category: 'length',
                from: 'millas',
                to: 'kilometros'
            },
            {
                pattern: /(\d+(?:\.\d+)?)\s*(kg|kilogramos?)\s*(?:a|en)\s*(libras?|lbs?)/i,
                category: 'weight',
                from: 'kilogramos',
                to: 'libras'
            },
            {
                pattern: /(\d+(?:\.\d+)?)\s*(libras?|lbs?)\s*(?:a|en)\s*(kg|kilogramos?)/i,
                category: 'weight',
                from: 'libras',
                to: 'kilogramos'
            },
            {
                pattern: /(\d+(?:\.\d+)?)\s*(litros?|l)\s*(?:a|en)\s*(galones?)/i,
                category: 'volume',
                from: 'litros',
                to: 'galones_us'
            },
            {
                pattern: /(\d+(?:\.\d+)?)\s*(galones?)\s*(?:a|en)\s*(litros?|l)/i,
                category: 'volume',
                from: 'galones_us',
                to: 'litros'
            },
            {
                pattern: /(\d+(?:\.\d+)?)\s*°?f(?:ahrenheit)?\s*(?:a|en)\s*°?c(?:elsius)?/i,
                category: 'temperature',
                from: 'fahrenheit',
                to: 'celsius'
            },
            {
                pattern: /(\d+(?:\.\d+)?)\s*°?c(?:elsius)?\s*(?:a|en)\s*°?f(?:ahrenheit)?/i,
                category: 'temperature',
                from: 'celsius',
                to: 'fahrenheit'
            },
            {
                pattern: /(\d+(?:\.\d+)?)\s*(hect[aá]reas?|ha)\s*(?:a|en)\s*(metros?\s*cuadrados?|m2|m²)/i,
                category: 'area',
                from: 'hectareas',
                to: 'metros_cuadrados'
            }
        ];

        this.history = JSON.parse(localStorage.getItem('convertpro_history') || '[]');
        this.favorites = JSON.parse(localStorage.getItem('convertpro_favorites') || '[]');
        this.stats = JSON.parse(localStorage.getItem('convertpro_stats') || '{}');

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.populateUnitSelectors();
        this.updateStats();
        this.updateTime();
        this.showWelcomeMessage();
        this.updateHistoryDisplay();
        this.updateFavoritesDisplay();
        this.updateRecentActivity();
        this.loadTheme();
        
        // Actualizar hora cada segundo
        setInterval(() => this.updateTime(), 1000);
        
        // Auto-guardar datos cada 30 segundos
        setInterval(() => this.saveData(), 30000);
    }

    setupEventListeners() {
        // Funcionalidad del chat
        document.getElementById('sendBtn').addEventListener('click', () => this.sendMessage());
        document.getElementById('chatInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        // Conversor rápido
        document.getElementById('categorySelect').addEventListener('change', (e) => {
            this.updateUnitOptions(e.target.value);
        });
        document.getElementById('convertBtn').addEventListener('click', () => this.quickConvert());

        // Tarjetas de acción rápida
        document.querySelectorAll('.action-card').forEach(card => {
            card.addEventListener('click', () => {
                const example = card.getAttribute('data-example');
                document.getElementById('chatInput').value = example;
                this.sendMessage();
                this.switchSection('chat');
            });
        });

        // Navegación
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.switchSection(e.target.getAttribute('data-section'));
            });
        });

        // Cambio de tema
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    populateUnitSelectors() {
        const categorySelect = document.getElementById('categorySelect');
        this.updateUnitOptions(categorySelect.value);
    }

    updateUnitOptions(category) {
        const fromUnit = document.getElementById('fromUnit');
        const toUnit = document.getElementById('toUnit');
        
        if (!category || !this.conversions[category]) return;
        
        fromUnit.innerHTML = '';
        toUnit.innerHTML = '';
        
        Object.keys(this.conversions[category]).forEach(unit => {
            if (category === 'temperature') return; // La temperatura se maneja diferente
            
            const label = this.unitLabels[category][unit] || unit;
            fromUnit.innerHTML += `<option value="${unit}">${label}</option>`;
            toUnit.innerHTML += `<option value="${unit}">${label}</option>`;
        });
        
        if (category === 'temperature') {
            const tempUnits = ['celsius', 'fahrenheit', 'kelvin'];
            tempUnits.forEach(unit => {
                const label = this.unitLabels[category][unit];
                fromUnit.innerHTML += `<option value="${unit}">${label}</option>`;
                toUnit.innerHTML += `<option value="${unit}">${label}</option>`;
            });
        }
    }

    sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (!message) return;
        
        this.addMessage(message, 'user');
        input.value = '';
        
        // Procesar lenguaje natural
        const result = this.processNaturalLanguage(message);
        
        setTimeout(() => {
            if (result) {
                this.addMessage(result, 'assistant');
            } else {
                this.addMessage('Lo siento, no pude entender tu solicitud. Intenta con algo como "convierte 10 metros a pies" o "100°F a celsius".', 'assistant');
            }
        }, 500);
    }

    addMessage(content, type) {
        const messagesContainer = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = content;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    processNaturalLanguage(input) {
        // Buscar patrones coincidentes
        for (const pattern of this.nlpPatterns) {
            const match = input.match(pattern.pattern);
            if (match) {
                const value = parseFloat(match[1]);
                const result = this.convertUnits(value, pattern.category, pattern.from, pattern.to);
                
                if (result !== null) {
                    const conversion = {
                        original: value,
                        fromUnit: pattern.from,
                        result: result,
                        toUnit: pattern.to,
                        category: pattern.category,
                        timestamp: new Date().toISOString(),
                        input: input
                    };
                    
                    this.saveConversion(conversion);
                    return this.formatConversionResult(value, pattern.from, result, pattern.to, pattern.category);
                }
            }
        }
        
        // Patrones genéricos adicionales
        const genericPatterns = [
            /convierte?\s+(\d+(?:\.\d+)?)\s+(\w+)\s+(?:a|en)\s+(\w+)/i,
            /cu[aá]ntos?\s+(\w+)\s+son?\s+(\d+(?:\.\d+)?)\s+(\w+)/i
        ];
        
        for (const pattern of genericPatterns) {
            const match = input.match(pattern);
            if (match) {
                // Intentar procesar con patrones genéricos
                return 'Por favor, usa un formato más específico como "convierte 10 metros a pies" o selecciona una categoría en el conversor rápido.';
            }
        }
        
        return null;
    }

    convertUnits(value, category, fromUnit, toUnit) {
        if (!this.conversions[category]) return null;
        
        if (category === 'temperature') {
            if (this.conversions[category][fromUnit] && this.conversions[category][fromUnit][toUnit]) {
                return this.conversions[category][fromUnit][toUnit](value);
            }
        } else {
            const fromFactor = this.conversions[category][fromUnit];
            const toFactor = this.conversions[category][toUnit];
            
            if (fromFactor && toFactor) {
                // Convertir a unidad base y luego a unidad objetivo
                const baseValue = value / fromFactor;
                return baseValue * toFactor;
            }
        }
        
        return null;
    }

    formatConversionResult(value, fromUnit, result, toUnit, category) {
        const fromLabel = this.unitLabels[category][fromUnit] || fromUnit;
        const toLabel = this.unitLabels[category][toUnit] || toUnit;
        
        const resultFormatted = parseFloat(result.toFixed(6));
        
        return `${value} ${fromLabel} = ${resultFormatted} ${toLabel}`;
    }

    quickConvert() {
        const category = document.getElementById('categorySelect').value;
        const value = parseFloat(document.getElementById('valueInput').value);
        const fromUnit = document.getElementById('fromUnit').value;
        const toUnit = document.getElementById('toUnit').value;
        const resultDiv = document.getElementById('quickResult');
        
        if (!category || isNaN(value) || !fromUnit || !toUnit) {
            resultDiv.innerHTML = '<span style="color: #dc3545;">Por favor, completa todos los campos</span>';
            return;
        }
        
        if (fromUnit === toUnit) {
            resultDiv.innerHTML = `<span style="color: #ffc107;">${value} ${this.unitLabels[category][fromUnit]} = ${value} ${this.unitLabels[category][toUnit]}</span>`;
            return;
        }
        
        const result = this.convertUnits(value, category, fromUnit, toUnit);
        
        if (result !== null) {
            const conversion = {
                original: value,
                fromUnit: fromUnit,
                result: result,
                toUnit: toUnit,
                category: category,
                timestamp: new Date().toISOString(),
                input: `Conversión rápida: ${value} ${this.unitLabels[category][fromUnit]} a ${this.unitLabels[category][toUnit]}`
            };
            
            this.saveConversion(conversion);
            
            const formatted = this.formatConversionResult(value, fromUnit, result, toUnit, category);
            resultDiv.innerHTML = `<span style="color: #28a745;">${formatted}</span>`;
            
            this.showNotification('¡Conversión realizada exitosamente!', 'success');
        } else {
            resultDiv.innerHTML = '<span style="color: #dc3545;">Error en la conversión</span>';
            this.showNotification('Error al realizar la conversión', 'error');
        }
    }

    saveConversion(conversion) {
        this.history.unshift(conversion);
        if (this.history.length > 100) {
            this.history = this.history.slice(0, 100);
        }
        
        // Actualizar estadísticas
        if (!this.stats.totalConversions) this.stats.totalConversions = 0;
        if (!this.stats.categoryCounts) this.stats.categoryCounts = {};
        
        this.stats.totalConversions++;
        this.stats.categoryCounts[conversion.category] = (this.stats.categoryCounts[conversion.category] || 0) + 1;
        
        this.updateStats();
        this.updateHistoryDisplay();
        this.updateRecentActivity();
        this.saveData();
    }

    addToFavorites(conversion) {
        const favoriteId = `${conversion.original}_${conversion.fromUnit}_${conversion.toUnit}_${conversion.category}`;
        
        // Verificar si ya existe en favoritos
        const exists = this.favorites.some(fav => 
            fav.original === conversion.original && 
            fav.fromUnit === conversion.fromUnit && 
            fav.toUnit === conversion.toUnit && 
            fav.category === conversion.category
        );
        
        if (!exists) {
            const favorite = {
                ...conversion,
                id: favoriteId,
                addedAt: new Date().toISOString()
            };
            
            this.favorites.push(favorite);
            this.updateFavoritesDisplay();
            this.saveData();
            this.showNotification('Agregado a favoritos', 'success');
        } else {
            this.showNotification('Ya está en favoritos', 'warning');
        }
    }

    removeFromFavorites(favoriteId) {
        this.favorites = this.favorites.filter(fav => fav.id !== favoriteId);
        this.updateFavoritesDisplay();
        this.saveData();
        this.showNotification('Eliminado de favoritos', 'success');
    }

    updateHistoryDisplay() {
        const historyContent = document.getElementById('historyContent');
        
        if (this.history.length === 0) {
            historyContent.innerHTML = '<p style="color: #6c757d;">No hay conversiones en el historial</p>';
            return;
        }
        
        let historyHTML = '<div style="max-height: 400px; overflow-y: auto;">';
        
        this.history.slice(0, 20).forEach((conversion, index) => {
            const date = new Date(conversion.timestamp).toLocaleDateString('es-ES');
            const time = new Date(conversion.timestamp).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
            const fromLabel = this.unitLabels[conversion.category][conversion.fromUnit] || conversion.fromUnit;
            const toLabel = this.unitLabels[conversion.category][conversion.toUnit] || conversion.toUnit;
            
            historyHTML += `
                <div style="padding: 0.8rem; margin-bottom: 0.5rem; background: #f8f9fa; border-radius: 8px; border-left: 3px solid var(--accent);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.3rem;">
                        <strong style="color: var(--text-primary);">${conversion.original} ${fromLabel} = ${parseFloat(conversion.result.toFixed(4))} ${toLabel}</strong>
                        <div style="display: flex; gap: 0.5rem;">
                            <button onclick="convertProApp.addToFavorites(convertProApp.history[${index}])" 
                                    style="background: var(--accent); color: white; border: none; padding: 0.2rem 0.5rem; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">
                                ⭐ Favorito
                            </button>
                        </div>
                    </div>
                    <small style="color: var(--text-muted);">${date} a las ${time}</small>
                </div>
            `;
        });
        
        historyHTML += '</div>';
        historyContent.innerHTML = historyHTML;
    }

    updateFavoritesDisplay() {
        const favoritesContent = document.getElementById('favoritesContent');
        
        if (this.favorites.length === 0) {
            favoritesContent.innerHTML = '<p style="color: #6c757d;">No hay favoritos guardados aún</p>';
            return;
        }
        
        let favoritesHTML = '<div style="max-height: 300px; overflow-y: auto;">';
        
        this.favorites.forEach((favorite) => {
            const fromLabel = this.unitLabels[favorite.category][favorite.fromUnit] || favorite.fromUnit;
            const toLabel = this.unitLabels[favorite.category][favorite.toUnit] || favorite.toUnit;
            
            favoritesHTML += `
                <div style="padding: 0.8rem; margin-bottom: 0.5rem; background: #fff3cd; border-radius: 8px; border-left: 3px solid #ffc107;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <strong style="color: var(--text-primary);">${favorite.original} ${fromLabel} = ${parseFloat(favorite.result.toFixed(4))} ${toLabel}</strong>
                        <button onclick="convertProApp.removeFromFavorites('${favorite.id}')" 
                                style="background: #dc3545; color: white; border: none; padding: 0.2rem 0.5rem; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">
                            🗑️ Eliminar
                        </button>
                    </div>
                </div>
            `;
        });
        
        favoritesHTML += '</div>';
        favoritesContent.innerHTML = favoritesHTML;
    }

    updateRecentActivity() {
        const recentActivity = document.getElementById('recentActivity');
        
        if (this.history.length === 0) {
            recentActivity.innerHTML = '<p style="color: #6c757d;">No hay actividad reciente</p>';
            return;
        }
        
        const recent = this.history.slice(0, 5);
        let activityHTML = '';
        
        recent.forEach(conversion => {
            const time = new Date(conversion.timestamp).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
            const fromLabel = this.unitLabels[conversion.category][conversion.fromUnit] || conversion.fromUnit;
            const toLabel = this.unitLabels[conversion.category][conversion.toUnit] || conversion.toUnit;
            
            activityHTML += `
                <div style="padding: 0.5rem 0; border-bottom: 1px solid #dee2e6;">
                    <div style="font-size: 0.9rem; color: var(--text-primary);">${conversion.original} ${fromLabel} → ${parseFloat(conversion.result.toFixed(2))} ${toLabel}</div>
                    <small style="color: var(--text-muted);">${time}</small>
                </div>
            `;
        });
        
        recentActivity.innerHTML = activityHTML;
    }

    updateStats() {
        const totalConversions = this.stats.totalConversions || 0;
        const categoryCounts = this.stats.categoryCounts || {};
        
        document.getElementById('totalConversions').textContent = totalConversions;
        document.getElementById('dashTotalConversions').textContent = totalConversions;
        
        // Encontrar categoría más usada
        let topCategory = '-';
        let maxCount = 0;
        const categoryNames = {
            length: 'Longitud',
            weight: 'Peso',
            volume: 'Volumen',
            temperature: 'Temperatura',
            area: 'Área',
            speed: 'Velocidad'
        };
        
        for (const [category, count] of Object.entries(categoryCounts)) {
            if (count > maxCount) {
                maxCount = count;
                topCategory = categoryNames[category] || category;
            }
        }
        
        document.getElementById('topCategory').textContent = topCategory;
        
        // Calcular tiempo activo aproximado
        const activeMinutes = Math.floor(totalConversions * 0.5) + Math.floor(Math.random() * 10);
        document.getElementById('activeTime').textContent = `${activeMinutes} min`;
    }

    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('es-ES', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        document.getElementById('currentTime').textContent = timeString;
    }

    showWelcomeMessage() {
        setTimeout(() => {
            this.addMessage('¡Hola! Soy tu asistente de conversiones con IA. Puedes decirme qué quieres convertir en lenguaje natural, como "convierte 5 metros a pies" o "100°C a Fahrenheit".', 'system');
        }, 1000);
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    switchSection(sectionName) {
        // Remover clase active de todas las secciones
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Remover clase active de todos los elementos de navegación
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Activar la sección solicitada
        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // Activar el elemento de navegación correspondiente
        const navItem = document.querySelector(`[data-section="${sectionName}"]`);
        if (navItem) {
            navItem.classList.add('active');
        }

        // Actualizar contenido específico de la sección
        if (sectionName === 'history') {
            this.updateHistoryDisplay();
        } else if (sectionName === 'dashboard') {
            this.updateFavoritesDisplay();
            this.updateRecentActivity();
        }
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Aplicar el nuevo tema
        this.setTheme(newTheme);
        
        // Guardar preferencia
        localStorage.setItem('convertpro_theme', newTheme);
        
        // Mostrar notificación
        const themeText = newTheme === 'dark' ? 'oscuro' : 'claro';
        this.showNotification(`Tema ${themeText} activado`, 'success');
        
        // Actualizar icono del botón
        this.updateThemeIcon(newTheme);
    }

    setTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
        
        // Actualizar variables CSS dinámicamente si es necesario
        this.updateThemeSpecificElements(theme);
    }

    loadTheme() {
        // Cargar tema guardado o usar preferencia del sistema
        const savedTheme = localStorage.getItem('convertpro_theme');
        let theme = 'light'; // tema por defecto
        
        if (savedTheme) {
            theme = savedTheme;
        } else {
            // Detectar preferencia del sistema
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                theme = 'dark';
            }
        }
        
        this.setTheme(theme);
        this.updateThemeIcon(theme);
        
        // Escuchar cambios en la preferencia del sistema
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!localStorage.getItem('convertpro_theme')) {
                    const systemTheme = e.matches ? 'dark' : 'light';
                    this.setTheme(systemTheme);
                    this.updateThemeIcon(systemTheme);
                }
            });
        }
    }

    updateThemeIcon(theme) {
        const themeToggle = document.getElementById('themeToggle');
        const icon = themeToggle.querySelector('i');
        
        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
            themeToggle.title = 'Cambiar a tema claro';
        } else {
            icon.className = 'fas fa-moon';
            themeToggle.title = 'Cambiar a tema oscuro';
        }
    }

    updateThemeSpecificElements(theme) {
        // Actualizar elementos específicos que necesiten ajustes dinámicos
        const chatMessages = document.getElementById('chatMessages');
        const historyContent = document.getElementById('historyContent');
        const favoritesContent = document.getElementById('favoritesContent');
        
        // Aplicar estilos específicos si es necesario
        if (theme === 'dark') {
            // Ajustes específicos para tema oscuro
            this.applyDarkThemeStyles();
        } else {
            // Ajustes específicos para tema claro
            this.applyLightThemeStyles();
        }
    }

    applyDarkThemeStyles() {
        // Estilos adicionales para tema oscuro
        const style = document.createElement('style');
        style.id = 'dark-theme-overrides';
        style.innerHTML = `
            [data-theme="dark"] .message.user {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }
            
            [data-theme="dark"] .message.system {
                background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
            }
            
            [data-theme="dark"] button[style*="background: var(--accent)"] {
                background: #00d4ff !important;
            }
            
            [data-theme="dark"] button[style*="background: #dc3545"] {
                background: #ff4757 !important;
            }
            
            [data-theme="dark"] button[style*="background: var(--accent-3)"] {
                background: #4ecdc4 !important;
            }
        `;
        
        // Remover estilo anterior si existe
        const existingStyle = document.getElementById('dark-theme-overrides');
        if (existingStyle) {
            existingStyle.remove();
        }
        
        document.head.appendChild(style);
    }

    applyLightThemeStyles() {
        // Remover estilos específicos del tema oscuro
        const darkOverrides = document.getElementById('dark-theme-overrides');
        if (darkOverrides) {
            darkOverrides.remove();
        }
    }

    getCurrentTheme() {
        return document.documentElement.getAttribute('data-theme') || 'light';
    }

    saveData() {
        try {
            localStorage.setItem('convertpro_history', JSON.stringify(this.history));
            localStorage.setItem('convertpro_favorites', JSON.stringify(this.favorites));
            localStorage.setItem('convertpro_stats', JSON.stringify(this.stats));
        } catch (error) {
            console.warn('No se pudieron guardar los datos:', error);
        }
    }

    getUsageAnalytics() {
        return {
            totalConversions: this.stats.totalConversions || 0,
            categoryCounts: this.stats.categoryCounts || {},
            historyLength: this.history.length
        };
    }

    getRecentConversions(limit = 10) {
        return this.history.slice(0, limit);
    }

    exportData() {
        const data = {
            history: this.history,
            favorites: this.favorites,
            stats: this.stats,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'convertpro-data.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showNotification('Datos exportados exitosamente', 'success');
    }

    clearHistory() {
        this.history = [];
        this.updateHistoryDisplay();
        this.updateRecentActivity();
        this.saveData();
        this.showNotification('Historial eliminado', 'success');
    }

    clearFavorites() {
        this.favorites = [];
        this.updateFavoritesDisplay();
        this.saveData();
        this.showNotification('Favoritos eliminados', 'success');
    }

    startVoiceInput() {
        if ('webkitSpeechRecognition' in window) {
            const recognition = new webkitSpeechRecognition();
            recognition.lang = 'es-ES';
            recognition.continuous = false;
            recognition.interimResults = false;
            
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                document.getElementById('chatInput').value = transcript;
                this.sendMessage();
            };
            
            recognition.onerror = () => {
                this.showNotification('Error con el reconocimiento de voz', 'error');
            };
            
            recognition.start();
            this.showNotification('Escuchando... Habla ahora', 'warning');
        } else {
            this.showNotification('Reconocimiento de voz no disponible en este navegador', 'error');
        }
    }
}

// Inicializar la aplicación cuando se carge la página
document.addEventListener('DOMContentLoaded', () => {
    window.convertProApp = new ConvertProApp();
}); 