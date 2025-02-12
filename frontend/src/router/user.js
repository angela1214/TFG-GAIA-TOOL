import WelcomeView from '../views/WelcomeView.vue';
import LoginView from '../views/LoginView.vue';
import HomeView from '../views/HomeView.vue';
import ConfigurationView from '../views/ConfigurationView.vue';

const userRoutes = [
    { 
        path: '/welcome', 
        name: 'Welcome',
        component: WelcomeView 
    },
    { 
        path: '/login', 
        name: 'Login',
        component: LoginView 
    },
    { 
        path: '/signup', 
        name: 'Signup',
        component: LoginView 
    },
    { 
        path: '/home', 
        name: 'Home',
        component: HomeView,
        meta: { requiresAuth: true } 
    }, 
    { 
        path: '/configuration', 
        name: 'Configuration',
        component: ConfigurationView,
        meta: { requiresAuth: true } 
    }, 
    
];

export default userRoutes;