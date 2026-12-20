import numpy as np

image = np.array([[0,0,0,0,0],
                  [0,1,1,1,1],
                  [0,1,1,1,1],
                  [0,0,0,0,0],
                  [0,0,0,0,0]])
kernel = np.ones((3,3))/9
row, col, pad, stride = 0,0,0,1
r,c = row*stride,col*stride
patch = np.pad(image,pad)[r:r+3,c:c+3]
print(patch,patch*kernel,(patch*kernel).sum(),sep='\n')
assert np.isclose((patch*kernel).sum(),4/9)
