// Configurações das APIs
const API_CONFIG = {
    CEP_API: 'https://viacep.com.br/ws',
    WEATHER_API_KEY: 'sua_chave_aqui', // Substitua pela sua chave da OpenWeatherMap
    WEATHER_API: 'https://api.openweathermap.org/data/2.5'
};

// Elementos DOM
const elements = {
    cepForm: document.getElementById('cep-form'),
    cepInput: document.getElementById('cep-input'),
    searchBtn: document.getElementById('search-btn'),
    loading: document.getElementById('loading'),
    errorMessage: document.getElementById('error-message'),
    errorText: document.getElementById('error-text'),
    results: document.getElementById('results'),
    locationCep: document.getElementById('location-cep'),
    locationStreet: document.getElementById('location-street'),
    locationDistrict: document.getElementById('location-district'),
    locationCity: document.getElementById('location-city'),
    locationState: document.getElementById('location-state'),
    favoriteBtn: document.getElementById('favorite-btn'),
    weatherIcon: document.getElementById('weather-icon'),
    temperature: document.getElementById('temperature'),
    weatherDescription: document.getElementById('weather-description'),
    feelsLike: document.getElementById('feels-like'),
    humidity: document.getElementById('humidity'),
    windSpeed: document.getElementById('wind-speed'),
    historyList: document.getElementById('history-list'),
    clearHistory: document.getElementById('clear-history'),
    favoritesList: document.getElementById('favorites-list'),
    clearFavorites: document.getElementById('clear-favorites')
};

// Estado da aplicação
let currentLocation = null;
let searchHistory = JSON.parse(localStorage.getItem('searchHistory')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    loadHistory();
    loadFavorites();
    formatCepInput();
});

// Event Listeners
function setupEventListeners() {
    elements.cepForm.addEventListener('submit', handleCepSearch);
    elements.favoriteBtn.addEventListener('click', handleFavoriteToggle);
    elements.clearHistory.addEventListener('click', clearSearchHistory);
    elements.clearFavorites.addEventListener('click', clearFavoritesList);
}

// Formatação do input CEP
function formatCepInput() {
    elements.cepInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 5) {
            value = value.replace(/^(\d{5})(\d)/, '$1-$2');
        }
        e.target.value = value;
    });
}

// Manipulador de busca por CEP
async function handleCepSearch(e) {
    e.preventDefault();
    
    const cep = elements.cepInput.value.replace(/\D/g, '');
    
    if (!isValidCep(cep)) {
        showError('Por favor, digite um CEP válido com 8 dígitos.');
        return;
    }
    
    showLoading();
    hideError();
    hideResults();
    
    try {
        const locationData = await fetchLocationData(cep);
        const weatherData = await fetchWeatherData(locationData.localidade, locationData.uf);
        
        currentLocation = {
            ...locationData,
            weather: weatherData,
            searchDate: new Date().toLocaleString('pt-BR')
        };
        
        displayResults(currentLocation);
        addToHistory(currentLocation);
        hideLoading();
        
    } catch (error) {
        hideLoading();
        showError(error.message);
        console.error('Erro na busca:', error);
    }
}

// Validação de CEP
function isValidCep(cep) {
    return /^\d{5}-?\d{3}$/.test(cep) || /^\d{8}$/.test(cep);
}

// Buscar dados de localização
async function fetchLocationData(cep) {
    const response = await fetch(`${API_CONFIG.CEP_API}/${cep}/json/`);
    
    if (!response.ok) {
        throw new Error('Erro ao buscar informações do CEP');
    }
    
    const data = await response.json();
    
    if (data.erro) {
        throw new Error('CEP não encontrado');
    }
    
    return data;
}

// Buscar dados do clima
async function fetchWeatherData(city, state) {
    // Como a chave da API pode não estar configurada, vamos simular dados do clima
    if (API_CONFIG.WEATHER_API_KEY === 'sua_chave_aqui') {
        return generateMockWeatherData(city);
    }
    
    try {
        const response = await fetch(
            `${API_CONFIG.WEATHER_API}/weather?q=${city},${state},BR&appid=${API_CONFIG.WEATHER_API_KEY}&units=metric&lang=pt_br`
        );
        
        if (!response.ok) {
            throw new Error('Erro ao buscar dados do clima');
        }
        
        const data = await response.json();
        return {
            temperature: Math.round(data.main.temp),
            feelsLike: Math.round(data.main.feels_like),
            humidity: data.main.humidity,
            windSpeed: Math.round(data.wind.speed * 3.6), // m/s para km/h
            description: data.weather[0].description,
            icon: data.weather[0].icon
        };
    } catch (error) {
        console.warn('Usando dados simulados do clima:', error.message);
        return generateMockWeatherData(city);
    }
}

// Gerar dados simulados do clima
function generateMockWeatherData(city) {
    const temperatures = [18, 22, 25, 28, 31, 24, 19];
    const descriptions = ['céu limpo', 'parcialmente nublado', 'nublado', 'chuva leve', 'ensolarado'];
    const icons = ['01d', '02d', '03d', '10d', '01d'];
    
    const temp = temperatures[Math.floor(Math.random() * temperatures.length)];
    const descIndex = Math.floor(Math.random() * descriptions.length);
    
    return {
        temperature: temp,
        feelsLike: temp + Math.floor(Math.random() * 5) - 2,
        humidity: Math.floor(Math.random() * 40) + 40,
        windSpeed: Math.floor(Math.random() * 20) + 5,
        description: descriptions[descIndex],
        icon: icons[descIndex]
    };
}

// Exibir resultados
function displayResults(location) {
    // Dados de localização
    elements.locationCep.textContent = location.cep;
    elements.locationStreet.textContent = location.logradouro || 'Não informado';
    elements.locationDistrict.textContent = location.bairro || 'Não informado';
    elements.locationCity.textContent = location.localidade;
    elements.locationState.textContent = `${location.localidade} - ${location.uf}`;
    
    // Dados do clima
    elements.temperature.textContent = location.weather.temperature;
    elements.weatherDescription.textContent = location.weather.description;
    elements.feelsLike.textContent = `${location.weather.feelsLike}°C`;
    elements.humidity.textContent = `${location.weather.humidity}%`;
    elements.windSpeed.textContent = `${location.weather.windSpeed} km/h`;
    
    // Ícone do clima
    elements.weatherIcon.src = `https://openweathermap.org/img/wn/${location.weather.icon}@2x.png`;
    elements.weatherIcon.alt = location.weather.description;
    
    // Botão de favorito
    updateFavoriteButton(location);
    
    showResults();
}

// Atualizar botão de favorito
function updateFavoriteButton(location) {
    const isFavorited = favorites.some(fav => fav.cep === location.cep);
    const icon = elements.favoriteBtn.querySelector('i');
    
    if (isFavorited) {
        elements.favoriteBtn.classList.add('favorited');
        icon.className = 'fas fa-heart';
        elements.favoriteBtn.innerHTML = '<i class="fas fa-heart"></i> Remover dos Favoritos';
    } else {
        elements.favoriteBtn.classList.remove('favorited');
        icon.className = 'far fa-heart';
        elements.favoriteBtn.innerHTML = '<i class="far fa-heart"></i> Adicionar aos Favoritos';
    }
}

// Manipular favoritos
function handleFavoriteToggle() {
    if (!currentLocation) return;
    
    const existingIndex = favorites.findIndex(fav => fav.cep === currentLocation.cep);
    
    if (existingIndex > -1) {
        favorites.splice(existingIndex, 1);
        showNotification('Local removido dos favoritos!', 'info');
    } else {
        const favoriteData = {
            cep: currentLocation.cep,
            city: currentLocation.localidade,
            state: currentLocation.uf,
            fullAddress: `${currentLocation.logradouro}, ${currentLocation.bairro}`,
            addedDate: new Date().toLocaleString('pt-BR')
        };
        favorites.push(favoriteData);
        showNotification('Local adicionado aos favoritos!', 'success');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoriteButton(currentLocation);
    loadFavorites();
}

// Adicionar ao histórico
function addToHistory(location) {
    const historyItem = {
        cep: location.cep,
        city: location.localidade,
        state: location.uf,
        fullAddress: `${location.logradouro}, ${location.bairro}`,
        searchDate: location.searchDate,
        weather: location.weather
    };
    
    // Remove duplicatas
    searchHistory = searchHistory.filter(item => item.cep !== location.cep);
    
    // Adiciona no início
    searchHistory.unshift(historyItem);
    
    // Mantém apenas os últimos 10 itens
    searchHistory = searchHistory.slice(0, 10);
    
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
    loadHistory();
}

// Carregar histórico
function loadHistory() {
    if (searchHistory.length === 0) {
        elements.historyList.innerHTML = '<p class="empty-message">Nenhuma consulta realizada ainda</p>';
        elements.clearHistory.classList.add('hidden');
        return;
    }
    
    elements.historyList.innerHTML = searchHistory.map(item => `
        <div class="history-item">
            <div class="item-info">
                <h4>${item.city} - ${item.state}</h4>
                <p>${item.fullAddress}</p>
                <p><small>Consultado em: ${item.searchDate}</small></p>
                <p><small>Temp: ${item.weather.temperature}°C - ${item.weather.description}</small></p>
            </div>
            <div class="item-actions">
                <button class="action-btn consult-btn" onclick="consultHistoryItem('${item.cep}')">
                    <i class="fas fa-search"></i> Consultar
                </button>
                <button class="action-btn remove-btn" onclick="removeHistoryItem('${item.cep}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    elements.clearHistory.classList.remove('hidden');
}

// Carregar favoritos
function loadFavorites() {
    if (favorites.length === 0) {
        elements.favoritesList.innerHTML = '<p class="empty-message">Nenhum local favoritado ainda</p>';
        elements.clearFavorites.classList.add('hidden');
        return;
    }
    
    elements.favoritesList.innerHTML = favorites.map(item => `
        <div class="favorite-item">
            <div class="item-info">
                <h4>${item.city} - ${item.state}</h4>
                <p>${item.fullAddress}</p>
                <p><small>Adicionado em: ${item.addedDate}</small></p>
            </div>
            <div class="item-actions">
                <button class="action-btn consult-btn" onclick="consultFavoriteItem('${item.cep}')">
                    <i class="fas fa-search"></i> Consultar
                </button>
                <button class="action-btn remove-btn" onclick="removeFavoriteItem('${item.cep}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    elements.clearFavorites.classList.remove('hidden');
}

// Consultar item do histórico
async function consultHistoryItem(cep) {
    elements.cepInput.value = cep;
    await handleCepSearch({ preventDefault: () => {} });
}

// Consultar item dos favoritos
async function consultFavoriteItem(cep) {
    elements.cepInput.value = cep;
    await handleCepSearch({ preventDefault: () => {} });
}

// Remover item do histórico
function removeHistoryItem(cep) {
    searchHistory = searchHistory.filter(item => item.cep !== cep);
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
    loadHistory();
    showNotification('Item removido do histórico!', 'info');
}

// Remover item dos favoritos
function removeFavoriteItem(cep) {
    favorites = favorites.filter(item => item.cep !== cep);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    loadFavorites();
    
    // Atualizar botão se for o local atual
    if (currentLocation && currentLocation.cep === cep) {
        updateFavoriteButton(currentLocation);
    }
    
    showNotification('Item removido dos favoritos!', 'info');
}

// Limpar histórico
function clearSearchHistory() {
    if (confirm('Tem certeza que deseja limpar todo o histórico de consultas?')) {
        searchHistory = [];
        localStorage.removeItem('searchHistory');
        loadHistory();
        showNotification('Histórico limpo com sucesso!', 'info');
    }
}

// Limpar favoritos
function clearFavoritesList() {
    if (confirm('Tem certeza que deseja remover todos os favoritos?')) {
        favorites = [];
        localStorage.removeItem('favorites');
        loadFavorites();
        
        // Atualizar botão se houver local atual
        if (currentLocation) {
            updateFavoriteButton(currentLocation);
        }
        
        showNotification('Favoritos limpos com sucesso!', 'info');
    }
}

// Funções de UI
function showLoading() {
    elements.loading.classList.remove('hidden');
}

function hideLoading() {
    elements.loading.classList.add('hidden');
}

function showError(message) {
    elements.errorText.textContent = message;
    elements.errorMessage.classList.remove('hidden');
}

function hideError() {
    elements.errorMessage.classList.add('hidden');
}

function showResults() {
    elements.results.classList.remove('hidden');
}

function hideResults() {
    elements.results.classList.add('hidden');
}

// Sistema de notificações
function showNotification(message, type = 'info') {
    // Remove notificações existentes
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Cria nova notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    // Animação de entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove após 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle',
        warning: 'fa-exclamation-triangle'
    };
    return icons[type] || icons.info;
}

function getNotificationColor(type) {
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        info: '#17a2b8',
        warning: '#ffc107'
    };
    return colors[type] || colors.info;
}

// Função para detectar localização automaticamente (opcional)
function detectUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    // Aqui você poderia usar uma API de geocoding reverso para obter o CEP
                    showNotification('Localização detectada! (Funcionalidade em desenvolvimento)', 'info');
                } catch (error) {
                    console.error('Erro ao detectar localização:', error);
                }
            },
            (error) => {
                console.error('Erro de geolocalização:', error);
            }
        );
    }
}

// Atalhos de teclado
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K para focar no input de pesquisa
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        elements.cepInput.focus();
    }
    
    // ESC para limpar resultados
    if (e.key === 'Escape') {
        hideResults();
        hideError();
        elements.cepInput.value = '';
        elements.cepInput.focus();
    }
});

// Service Worker para cache (opcional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registrado com sucesso:', registration);
            })
            .catch(registrationError => {
                console.log('Falha no registro do SW:', registrationError);
            });
    });
}

// Exportar funções para uso global
window.consultHistoryItem = consultHistoryItem;
window.consultFavoriteItem = consultFavoriteItem;
window.removeHistoryItem = removeHistoryItem;
window.removeFavoriteItem = removeFavoriteItem;