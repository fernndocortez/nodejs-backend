require('dotenv').config();
const pool_ 			= require('../../util/pool_');
const response_ 		= require('../../util/response');
const generalFx 		= require('../../util/general');
const moment 			= require('moment')
const { v5: uuidv5 } 	= require('uuid');
const shortid36 		= require('shortid-36');
const hash 				= require('object-hash');
const _ 				= require('lodash')
const validator 		= require('validator');
const bcrypt 			= require('bcrypt');
const jwt      			= require('jwt-simple');


exports.signin = async ctx => {
	
	return ctx.body = response_.success({
		name : 'hola mundo'
	}, 'Ok')

}
