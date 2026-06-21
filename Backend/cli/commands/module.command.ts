
import createFile from '../utils/create-file'
import {modelTemplate} from '../templates/model.template'
import {controllerTemplate} from '../templates/controller.template'
import {routeTemplate} from '../templates/route.template'
 const generateModule= async (moduleName: string) => {

    createFile('src/controllers/'+moduleName+'.controller.ts',controllerTemplate(moduleName))
    createFile('src/models/'+moduleName+'.models.ts',modelTemplate(moduleName))
    createFile('src/routes/'+moduleName+'.routes.ts',routeTemplate(moduleName))
}
export default generateModule