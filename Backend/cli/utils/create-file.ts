import fs from 'fs'

const createFile = (
  path: string,
  content: string = ''
) => {
  fs.writeFileSync(path, content)
}
export default createFile