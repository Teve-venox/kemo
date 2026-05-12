<script></script>

<template>
    <div class="card active-card">
        <h1>Purple Card</h1>
        <p>This is my purple card component.</p>
    </div>
</template>

<style scoped>
.card {
    background-color: purple;
    color: white;
    padding: 20px;
    border-radius: 12px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    transition: all 0.3s ease;
    cursor: pointer;
    border: 2px solid transparent;
}

.active-card:hover {
    background-color: #8b5cf6;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
    transform: translateY(-5px);
    border-color: #a855f7;
}

.card h1 {
    margin: 0 0 10px 0;
    font-size: 24px;
}

.card p {
    margin: 0;
    font-size: 16px;
}
</style>-

