import BusinessProcessView from '../views/BusinessProcessView.vue';
import OrganisationView from '..//views/OrganisationView.vue';


const organisationRoutes = [
    { 
        path: '/organisation', 
        name: 'Organisation',
        component: OrganisationView ,
        meta: { requiresAuth: true }
    }, 
    { 
        path: '/businessProcess', 
        name: 'BusinessProcess',
        component: BusinessProcessView ,
        meta: { requiresAuth: true }
    }, 
];

export default organisationRoutes;