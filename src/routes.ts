import { Router, Request, Response, NextFunction } from 'express'

const router = Router()

const tarefas = ["estudar", "estudar Backend"]

// entendendo Middlewares
// esta ali no meioo da req e antes de chamar o callback

router.use((req: Request, res: Response, next: NextFunction) => {
    console.log("passou pelo middleware global")

    return next()
})

function CheckTask(req: Request, res: Response, next: NextFunction) {
    if (!req.body.nome) {
        res.status(400).json({ error: "Nome invalido" })
    }

    return next();
}

function checkIndex(req: Request, res: Response, next: NextFunction) {
    const tarefa = tarefas[Number(req.params.index)]

    if (!tarefa) {
        return res.status(400).json({ error: "Tarefa não encontrada" })
    }

    return next();
}

router.get("/tarefas", (req: Request, res: Response) => {

    res.json(tarefas)
})

//istar tarefa unica
router.get("/tarefa/:index", (req: Request, res: Response) => {
    const index = req.params.index

    res.json({
        tarefa: tarefas[Number(index)]
    })

})

//cadastrar nova tarefa

router.post("/tarefa", CheckTask, (req: Request, res: Response) => {

    const { nome } = req.body;

    tarefas.push(nome)

    res.json(tarefas)

})

// atualizar unica tarefa

router.put("/tarefa/:index", CheckTask, checkIndex, (req: Request, res: Response) => {

    const { index } = req.params;
    const { nome } = req.body;

    tarefas[Number(index)] = nome;

    res.json(tarefas)

})

export { router };

// deletando tarefa

router.delete("/tarefa/:index", checkIndex, (req: Request, res: Response) => {
    const { index } = req.params;

    tarefas.splice(Number(index), 1)

    res.json({ message: "Tarefa deletada com sucesso!" })

})



