export function countBoard(){
    const response = await fetch('./plants.json')
    const data = await response.json();
}