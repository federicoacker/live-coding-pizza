function index(request, response) {
    response.json(menu);
}

function show(request, response) {
    const { id } = request.params;
    const realId = parseInt(id);

    if (isNaN(realId) || realId <= 0) {
        return response.status(404).json(
            {
                error: "Errore nell'id",
                result: null
            });
    }

    const foundPizza = menu.find((pizza) => pizza.id === realId);

    if (!foundPizza) {
        return response.status(404).json(
            {
                error: "Pizza non trovata",
                result: null
            });
    }

    response.json(
        {
            error: null,
            result: foundPizza
        }
    );
}

function store(request, response) {
    response.json({
        messaggio:"Richiesta di creazione"
    })
}

function update(request, response) {
    response.json({
        messaggio:"Richiesta di update"
    })

}

function modify(request, response) {
    response.json({
        messaggio:"Richiesta di modifica"
    })

}

function destroy(request, response) {
    response.json({
        messaggio:"Richiesta di distruzione"
    })

}

const pizzaController = {
    index,
    show,
    store,
    update,
    modify,
    destroy
}

export default pizzaController