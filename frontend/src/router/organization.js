import BusinessProcessView from '../views/BusinessProcessView.vue';
import OrganizationView from '..//views/OrganizationView.vue';


const organizationRoutes = [
    { 
        path: '/organization', 
        name: 'Organization',
        component: OrganizationView ,
        meta: { requiresAuth: true }
    }, 
    { 
        path: '/businessProcess', 
        name: 'BusinessProcess',
        component: BusinessProcessView ,
        meta: { requiresAuth: true }
    }, 
];

export default organizationRoutes;