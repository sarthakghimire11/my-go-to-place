import { tableStatuses } from '../dining/occupancy.service.js';
import * as service from './restaurant.service.js';

export const search = async (req, res) => res.json(await service.search(req.query));
export const profile = async (req, res) => res.json(await service.findProfile(req.params.id));
export const posts = async (req, res) => res.json(await service.listPosts(req.params.id, req.query));
export const menu = async (req, res) => res.json({ items: await service.listMenu(req.params.id) });
export const tables = async (req, res) => res.json({ items: await tableStatuses(req.params.id, req.query) });
export const signatureDishes = async (req, res) => res.json(await service.listSignatureDishes(req.query));
