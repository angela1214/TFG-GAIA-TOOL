import Vue from 'vue';
import Router from 'vue-router';
import userRoutes from './user';
import organizationRoutes from './organizations';
import indicatorRoutes from './indicators';
import processesRoutes from './businessProcesses';
import auditsRoutes from './audits';

Vue.use(Router);

const router = new Router({
    mode: 'history',
    routes: [
        ...userRoutes,
        ...organizationRoutes,
        ...indicatorRoutes,
        ...processesRoutes,
        ...auditsRoutes,
        {
            path: '/:catchAll(.*)',
            redirect: '/welcome'
        }
    ]
});

function isAuthenticated() {
    const token = localStorage.getItem('token');
    if(token != null){
        const parts = token.split('.');
        const payload = JSON.parse(atob(parts[1]));
        const expiration = payload.exp;

        if (!token || !expiration) {
            return false;
        }

        const currentTime = Math.floor(Date.now() / 1000);
        return currentTime < expiration;
    } else {
        return false;
    }
}

router.beforeEach((to, from, next) => {
    if (to.path === from.path) {
        next(false); 
    } else if (to.matched.some(record => record.meta.requiresAuth)) {
        if (!isAuthenticated()) {
            next({ name: 'Welcome' });
        } else {
            next();
        }
    } else {
        next();
    }
});

export default router;