import rasterio,numpy as np
from rasterio.vrt import WarpedVRT
from rasterio.transform import from_bounds
from rasterio.enums import Resampling
B=(28.930,40.975,29.055,41.060);W,H=500,340
tot=np.full((H,W),np.nan,'f4')
for n in (40,41):
  for e in (28,29):
    u=f'https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N{n}_00_E0{e}_00_DEM/Copernicus_DSM_COG_10_N{n}_00_E0{e}_00_DEM.tif'
    with rasterio.open(u) as s:
        # nearest cell reading in native grid
        from rasterio.windows import from_bounds as fb
        with WarpedVRT(s,crs='EPSG:4326',transform=from_bounds(*B,W,H),width=W,height=H,resampling=Resampling.bilinear,nodata=-9999) as v:
            a=v.read(1); m=a>-9000; tot=np.where(m&np.isnan(tot),a,tot)
print(np.isnan(tot).sum(),np.nanmin(tot),np.nanmax(tot)); np.save('raw/dem.npy',tot)
