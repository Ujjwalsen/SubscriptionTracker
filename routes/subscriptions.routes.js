import { Router } from "express";
import authorize from "../middlewares/auth.middleware.js";
import { createSubscription, getUserSubscriptions } from "../controllers/subscription.controller.js";

const subscriptionRouter = Router();

subscriptionRouter.get('/', (req,res)=> res.send({title:'GET Subscriptions'}));

subscriptionRouter.get('/:id', (req,res)=> res.send({title:'GET subscription details'}));

subscriptionRouter.post('/', authorize,createSubscription);

subscriptionRouter.put('/:id', (req,res)=> res.send({title:'UPDATE subscriptions'}));

subscriptionRouter.delete('/:id', (req,res)=> res.send({title:'DELETE subscriptions'}));

subscriptionRouter.get('/users/:id', authorize, getUserSubscriptions);

subscriptionRouter.put('/:id/cancel', (req,res)=> res.send({title:'CANCEL subscriptions'}));

subscriptionRouter.get('/upcoming-renewals', (req,res)=> res.send({title:'GET upcoming renewals'}));

export default subscriptionRouter;