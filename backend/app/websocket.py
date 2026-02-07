import asyncio

async def stream_odds(ws, get_data):
    await ws.accept()
    try:
        while True:
            await ws.send_json(get_data())
            await asyncio.sleep(1)
    except:
        await ws.close()
