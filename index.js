class Node {
    constructor(coord, parent = null) {
        this.coord = coord;
        this.parent = parent;
    }
}

class ChessBoard {
    nextValidMove([x, y]) {
        const moves = [];
        const directions = [
            [1, 2], [2, 1], [-1, 2], [-2, 1],
            [1, -2], [2, -1], [-1, -2], [-2, -1]
        ];

        for (const [dx, dy] of directions) {
            const nx = x + dx;
            const ny = y + dy;
            if (nx >= 0 && nx < 8 && ny >= 0 && ny < 8) {
                moves.push([nx, ny]);
            }
        }
        return moves;
    }

    printMoves(node) {
        const path = [];
        while (node) {
            path.push(node.coord);
            node = node.parent;
        }
        path.reverse();
        console.log(
            path.map(([x, y]) => `[${x}, ${y}]`).join(' => ')
        );
    }

    knightMoves(src, dest) {
        if (src[0] === dest[0] && src[1] === dest[1]) {
            console.log(`[${src}]`);
            return;
        }

        const visited = Array.from({ length: 8 }, () => Array(8).fill(false));
        const queue = [];
        let head = 0;

        queue.push(new Node(src));
        visited[src[0]][src[1]] = true;

        while (head < queue.length) {
            const curr = queue[head++];

            for (const next of this.nextValidMove(curr.coord)) {
                const [x, y] = next;

                if (x === dest[0] && y === dest[1]) {
                    this.printMoves(new Node(dest, curr));
                    return;
                }

                if (!visited[x][y]) {
                    visited[x][y] = true;
                    queue.push(new Node(next, curr));
                }
            }
        }
    }
}

const board = new ChessBoard();
board.knightMoves([3,3], [3,3]);