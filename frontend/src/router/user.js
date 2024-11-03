import WelcomeView from '../views/WelcomeView.vue';
import LoginView from '../views/LoginView.vue';
import AboutView from '../views/AboutView.vue';
import HomeView from '../views/HomeView.vue';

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
    
];

export default userRoutes;