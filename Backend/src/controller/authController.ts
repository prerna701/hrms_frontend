import { Request , Response } from 'express';
import User from '../models/UserModel';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';