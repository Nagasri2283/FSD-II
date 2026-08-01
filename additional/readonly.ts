class readonly {

    readonly id: number;

    constructor(id: number) {
        this.id = id;
    }

    display() {
        console.log(this.id);
    }
}

let st = new readonly(101);

st.display();