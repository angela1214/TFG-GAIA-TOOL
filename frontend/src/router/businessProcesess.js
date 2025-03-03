import BusinessProcesessView from '../views/BusinessProcesessView.vue';

const businessProcesessRoutes = [
    { 
        path: '/businessprocesess', 
        name: 'BusinessProcesess',
        component: BusinessProcesessView ,
        meta: { requiresAuth: true }
    }, 
];

export default businessProcesessRoutes;